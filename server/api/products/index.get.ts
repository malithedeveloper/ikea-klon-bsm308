import type { ProductsApiResponse } from '../../../shared/types'
import {
  collectColors,
  computePriceRange,
  filterAndSortProducts,
  getAllProducts,
  parseOptionalNumber,
  parseSortOption
} from '../../utils/catalog'

export default defineEventHandler((event): ProductsApiResponse => {
  const query = getQuery(event)
  const category = typeof query.category === 'string' && query.category.trim() ? query.category.trim() : null
  const color = typeof query.color === 'string' && query.color.trim() ? query.color.trim() : null
  const minPrice = parseOptionalNumber(query.minPrice)
  const maxPrice = parseOptionalNumber(query.maxPrice)
  const inStock = query.inStock === 'true' || query.inStock === '1'
  const discounted = query.discounted === 'true' || query.discounted === '1'
  const isNew = query.new === 'true' || query.isNew === 'true'
  const featured = query.featured === 'true' || query.featured === '1'
  const sort = parseSortOption(query.sort)
  const limit = parseOptionalNumber(query.limit)

  const allProducts = getAllProducts()
  const baseScoped = category
    ? filterAndSortProducts(allProducts, { category })
    : allProducts

  const filtered = filterAndSortProducts(allProducts, {
    category,
    color,
    minPrice,
    maxPrice,
    inStock,
    discounted,
    isNew,
    featured,
    sort
  })

  const items = limit && limit > 0 ? filtered.slice(0, limit) : filtered

  return {
    items,
    total: filtered.length,
    availableColors: collectColors(baseScoped),
    priceRange: computePriceRange(baseScoped),
    appliedFilters: {
      category,
      color,
      minPrice,
      maxPrice,
      inStock,
      discounted,
      isNew,
      featured,
      sort
    }
  }
})
