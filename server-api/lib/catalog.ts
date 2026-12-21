import type { Product, ProductColor, ProductList, PriceRange, SortOption } from '../../types'
import { categories } from './data'
import { ApiError } from './errors'

const SORTS: SortOption[] = ['featured', 'price-asc', 'price-desc', 'name-asc', 'name-desc', 'newest']
const DEFAULT_PAGE_SIZE = 12
const MAX_PAGE_SIZE = 100

export type RawQuery = Record<string, unknown>

export interface CatalogQuery {
  ids: number[] | null
  category: string
  color: string
  minPrice: number | null
  maxPrice: number | null
  inStock: boolean
  discounted: boolean
  isNew: boolean
  featured: boolean
  sort: SortOption
  page: number
  pageSize: number
}

// Arama ve renk karsilastirmasinda "Işık" ile "isik" ayni sayilir.
export function normalizeTurkish(value: string): string {
  return value
    .toLocaleLowerCase('tr-TR')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ı/g, 'i')
    .trim()
}

function readText(query: RawQuery, key: string): string {
  const raw = query[key]
  return typeof raw === 'string' ? raw.trim() : ''
}

function readNumber(query: RawQuery, key: string): number | null {
  const text = readText(query, key)
  if (!text) return null
  const value = Number(text)
  if (!Number.isFinite(value) || value < 0) {
    throw new ApiError('BAD_REQUEST', `"${key}" sıfır veya daha büyük bir sayı olmalıdır.`)
  }
  return value
}

function readPositiveInteger(query: RawQuery, key: string, fallback: number): number {
  const value = readNumber(query, key)
  if (value === null) return fallback
  if (!Number.isInteger(value) || value < 1) {
    throw new ApiError('BAD_REQUEST', `"${key}" pozitif bir tam sayı olmalıdır.`)
  }
  return value
}

export function readLimit(query: RawQuery, fallback: number): number {
  return Math.min(readPositiveInteger(query, 'limit', fallback), MAX_PAGE_SIZE)
}

// ids=101,205 biciminde gelir. Bos deger "hicbiri" demektir, parametre yoksa filtre uygulanmaz.
function readIds(query: RawQuery): number[] | null {
  if (typeof query.ids !== 'string') return null
  const ids = query.ids.split(',').filter(Boolean).map(Number)
  if (ids.some((id) => !Number.isInteger(id))) {
    throw new ApiError('BAD_REQUEST', '"ids" virgülle ayrılmış ürün numaraları olmalıdır.')
  }
  return ids
}

function readSort(query: RawQuery): SortOption {
  const text = readText(query, 'sort')
  if (!text) return 'featured'
  const sort = SORTS.find((option) => option === text)
  if (!sort) throw new ApiError('BAD_REQUEST', `Geçersiz sıralama. Seçenekler: ${SORTS.join(', ')}.`)
  return sort
}

export function parseCatalogQuery(query: RawQuery): CatalogQuery {
  const minPrice = readNumber(query, 'minPrice')
  const maxPrice = readNumber(query, 'maxPrice')
  if (minPrice !== null && maxPrice !== null && minPrice > maxPrice) {
    throw new ApiError('BAD_REQUEST', 'En düşük fiyat, en yüksek fiyattan büyük olamaz.')
  }
  return {
    ids: readIds(query),
    category: readText(query, 'category'),
    color: readText(query, 'color'),
    minPrice,
    maxPrice,
    inStock: readText(query, 'inStock') === 'true',
    discounted: readText(query, 'discounted') === 'true',
    isNew: readText(query, 'new') === 'true',
    featured: readText(query, 'featured') === 'true',
    sort: readSort(query),
    page: readPositiveInteger(query, 'page', 1),
    pageSize: Math.min(readPositiveInteger(query, 'pageSize', DEFAULT_PAGE_SIZE), MAX_PAGE_SIZE)
  }
}

export const isDiscounted = (product: Product): boolean =>
  product.originalPrice !== null && product.originalPrice > product.price

function matches(product: Product, query: CatalogQuery): boolean {
  if (query.ids && !query.ids.includes(product.id)) return false
  if (query.minPrice !== null && product.price < query.minPrice) return false
  if (query.maxPrice !== null && product.price > query.maxPrice) return false
  if (query.inStock && product.stock <= 0) return false
  if (query.discounted && !isDiscounted(product)) return false
  if (query.isNew && !product.isNew) return false
  if (query.featured && !product.featured) return false
  if (query.color) {
    const color = normalizeTurkish(query.color)
    if (!product.colors.some((entry) => normalizeTurkish(entry.name) === color)) return false
  }
  return true
}

function compare(a: Product, b: Product, sort: SortOption): number {
  switch (sort) {
    case 'price-asc':
      return a.price - b.price
    case 'price-desc':
      return b.price - a.price
    case 'name-asc':
      return a.name.localeCompare(b.name, 'tr')
    case 'name-desc':
      return b.name.localeCompare(a.name, 'tr')
    case 'newest':
      return Number(b.isNew) - Number(a.isNew) || b.id - a.id
    default:
      return Number(b.featured) - Number(a.featured) || b.rating - a.rating
  }
}

function collectColors(list: Product[]): ProductColor[] {
  const colors = new Map(list.flatMap((product) => product.colors).map((color) => [color.name, color]))
  return [...colors.values()].sort((a, b) => a.name.localeCompare(b.name, 'tr'))
}

function priceRange(list: Product[]): PriceRange {
  if (list.length === 0) return { min: 0, max: 0 }
  const prices = list.map((product) => product.price)
  return { min: Math.min(...prices), max: Math.max(...prices) }
}

// keepOrder: arama sonuclarinda varsayilan siralama yerine eslesme puanini korur.
export function listProducts(source: Product[], query: CatalogQuery, keepOrder = false): ProductList {
  let scoped = source
  if (query.category) {
    const category = categories.find((entry) => entry.slug === query.category)
    if (!category) throw new ApiError('NOT_FOUND', 'Kategori bulunamadı.')
    scoped = source.filter((product) => product.categoryId === category.id)
  }

  const filtered = scoped.filter((product) => matches(product, query))
  if (!(keepOrder && query.sort === 'featured')) {
    filtered.sort((a, b) => compare(a, b, query.sort))
  }

  const start = (query.page - 1) * query.pageSize
  return {
    items: filtered.slice(start, start + query.pageSize),
    pagination: {
      page: query.page,
      pageSize: query.pageSize,
      totalItems: filtered.length,
      totalPages: Math.max(1, Math.ceil(filtered.length / query.pageSize))
    },
    // Renk ve fiyat secenekleri filtreden once hesaplanir, yoksa secim yapinca digerleri kaybolur.
    availableColors: collectColors(scoped),
    priceRange: priceRange(scoped)
  }
}
