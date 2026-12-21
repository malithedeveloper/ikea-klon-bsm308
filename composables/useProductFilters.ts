import type { LocationQuery } from 'vue-router'
import type { ProductFilterState, SortOption } from '~/types'

const VALID_SORTS: SortOption[] = [
  'featured',
  'price-asc',
  'price-desc',
  'name-asc',
  'name-desc',
  'newest'
]

function parseNumberParam(raw: unknown): number | null {
  if (typeof raw !== 'string' || !raw.trim()) return null
  const num = Number(raw)
  return Number.isFinite(num) && num >= 0 ? num : null
}

function parseSortParam(raw: unknown): SortOption {
  if (typeof raw === 'string' && VALID_SORTS.includes(raw as SortOption)) {
    return raw as SortOption
  }
  return 'featured'
}

export function useProductFilters(fixedCategorySlug?: string) {
  const route = useRoute()
  const router = useRouter()

  const readFromQuery = (query: LocationQuery): ProductFilterState => ({
    category: fixedCategorySlug ?? (typeof query.category === 'string' ? query.category : ''),
    minPrice: parseNumberParam(query.minPrice),
    maxPrice: parseNumberParam(query.maxPrice),
    color: typeof query.color === 'string' ? query.color : '',
    inStockOnly: query.inStock === 'true',
    discountedOnly: query.discounted === 'true',
    newOnly: query.new === 'true',
    sort: parseSortParam(query.sort),
    page: Math.max(1, Math.trunc(parseNumberParam(query.page) ?? 1))
  })

  const filters = reactive<ProductFilterState>(readFromQuery(route.query))

  // Tarayici geri/ileri gecisinde veya ust menuden query degistiginde filtre durumunu senkronize eder.
  watch(
    () => route.query,
    (nextQuery) => {
      const parsed = readFromQuery(nextQuery)
      filters.category = parsed.category
      filters.minPrice = parsed.minPrice
      filters.maxPrice = parsed.maxPrice
      filters.color = parsed.color
      filters.inStockOnly = parsed.inStockOnly
      filters.discountedOnly = parsed.discountedOnly
      filters.newOnly = parsed.newOnly
      filters.sort = parsed.sort
      filters.page = parsed.page
    }
  )

  const syncToUrl = () => {
    const query: Record<string, string> = {}
    if (!fixedCategorySlug && filters.category) query.category = filters.category
    if (filters.minPrice !== null) query.minPrice = String(filters.minPrice)
    if (filters.maxPrice !== null) query.maxPrice = String(filters.maxPrice)
    if (filters.color) query.color = filters.color
    if (filters.inStockOnly) query.inStock = 'true'
    if (filters.discountedOnly) query.discounted = 'true'
    if (filters.newOnly) query.new = 'true'
    if (filters.sort !== 'featured') query.sort = filters.sort
    if (filters.page > 1) query.page = String(filters.page)
    // Arama sayfasinda aranan kelime korunur.
    if (typeof route.query.q === 'string') query.q = route.query.q

    router.push({ query })
  }

  const apiQueryParams = computed(() => {
    const params: Record<string, string | number | boolean> = {
      sort: filters.sort,
      page: filters.page
    }
    if (filters.category) params.category = filters.category
    if (filters.minPrice !== null) params.minPrice = filters.minPrice
    if (filters.maxPrice !== null) params.maxPrice = filters.maxPrice
    if (filters.color) params.color = filters.color
    if (filters.inStockOnly) params.inStock = 'true'
    if (filters.discountedOnly) params.discounted = 'true'
    if (filters.newOnly) params.new = 'true'
    return params
  })

  const activeFilterCount = computed(() => {
    let count = 0
    if (!fixedCategorySlug && filters.category) count++
    if (filters.minPrice !== null) count++
    if (filters.maxPrice !== null) count++
    if (filters.color) count++
    if (filters.inStockOnly) count++
    if (filters.discountedOnly) count++
    if (filters.newOnly) count++
    return count
  })

  const resetFilters = () => {
    filters.category = fixedCategorySlug ?? ''
    filters.minPrice = null
    filters.maxPrice = null
    filters.color = ''
    filters.inStockOnly = false
    filters.discountedOnly = false
    filters.newOnly = false
    filters.sort = 'featured'
    filters.page = 1
    syncToUrl()
  }

  const updateFilters = (patch: Partial<ProductFilterState>) => {
    // Filtre degisince ilk sayfaya donulur; yalnizca sayfa degisiyorsa patch.page gecerlidir.
    Object.assign(filters, { page: 1 }, patch)
    if (fixedCategorySlug) {
      filters.category = fixedCategorySlug
    }
    syncToUrl()
  }

  return {
    filters,
    apiQueryParams,
    activeFilterCount,
    updateFilters,
    resetFilters
  }
}
