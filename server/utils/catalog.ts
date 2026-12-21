import categoriesData from '../../server-api/data/categories.json'
import productsData from '../../server-api/data/products.json'
import type { Category, Product, ProductColor, SortOption } from '~/types'

const categories = categoriesData as Category[]
const products = productsData as Product[]

// Turkce buyuk/kucuk harf donusumlerini tutarli kilar (orn. I/i, S/s, C/c).
export function normalizeTurkish(value: string): string {
  return value
    .toLocaleLowerCase('tr-TR')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ı/g, 'i')
    .trim()
}

export function getAllCategories(): Category[] {
  return categories.map((category) => ({
    ...category,
    productCount: products.filter((product) => product.categoryId === category.id).length
  }))
}

export function getCategoryBySlug(slug: string): Category | undefined {
  const found = categories.find((category) => category.slug === slug)
  if (!found) return undefined
  return {
    ...found,
    productCount: products.filter((product) => product.categoryId === found.id).length
  }
}

export function getCategoryById(id: number): Category | undefined {
  return categories.find((category) => category.id === id)
}

export function getAllProducts(): Product[] {
  return products
}

export function collectColors(list: Product[]): ProductColor[] {
  const map = new Map<string, ProductColor>()
  for (const product of list) {
    for (const color of product.colors) {
      if (!map.has(color.name)) {
        map.set(color.name, color)
      }
    }
  }
  return Array.from(map.values()).sort((a, b) => a.name.localeCompare(b.name, 'tr'))
}

export function computePriceRange(list: Product[]): { min: number; max: number } {
  if (list.length === 0) return { min: 0, max: 0 }
  let min = list[0]!.price
  let max = list[0]!.price
  for (const item of list) {
    if (item.price < min) min = item.price
    if (item.price > max) max = item.price
  }
  return { min, max }
}

export interface CatalogQueryOptions {
  category?: string | null
  color?: string | null
  minPrice?: number | null
  maxPrice?: number | null
  inStock?: boolean
  discounted?: boolean
  isNew?: boolean
  featured?: boolean
  sort?: SortOption
}

export function parseSortOption(raw: unknown): SortOption {
  const allowed: SortOption[] = [
    'featured',
    'price-asc',
    'price-desc',
    'name-asc',
    'name-desc',
    'newest'
  ]
  if (typeof raw === 'string' && allowed.includes(raw as SortOption)) {
    return raw as SortOption
  }
  return 'featured'
}

export function parseOptionalNumber(raw: unknown): number | null {
  if (raw === undefined || raw === null || raw === '') return null
  const num = Number(raw)
  return Number.isFinite(num) && num >= 0 ? num : null
}

export function filterAndSortProducts(list: Product[], options: CatalogQueryOptions): Product[] {
  let result = [...list]

  if (options.category) {
    const targetCategory = categories.find(
      (cat) => cat.slug === options.category || String(cat.id) === options.category
    )
    if (targetCategory) {
      result = result.filter((item) => item.categoryId === targetCategory.id)
    } else {
      return []
    }
  }

  if (options.color) {
    const normalizedColor = normalizeTurkish(options.color)
    result = result.filter((item) =>
      item.colors.some((color) => normalizeTurkish(color.name) === normalizedColor)
    )
  }

  if (options.minPrice !== null && options.minPrice !== undefined) {
    result = result.filter((item) => item.price >= options.minPrice!)
  }

  if (options.maxPrice !== null && options.maxPrice !== undefined) {
    result = result.filter((item) => item.price <= options.maxPrice!)
  }

  if (options.inStock) {
    result = result.filter((item) => item.stock > 0)
  }

  if (options.discounted) {
    result = result.filter((item) => item.originalPrice !== null && item.originalPrice > item.price)
  }

  if (options.isNew) {
    result = result.filter((item) => item.isNew)
  }

  if (options.featured) {
    result = result.filter((item) => item.featured)
  }

  const sort = options.sort ?? 'featured'
  result.sort((a, b) => {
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
      case 'featured':
      default:
        return Number(b.featured) - Number(a.featured) || b.rating - a.rating
    }
  })

  return result
}
