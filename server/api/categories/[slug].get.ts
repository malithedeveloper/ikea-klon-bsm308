import type { CategoryDetailApiResponse } from '../../../shared/types'
import {
  collectColors,
  computePriceRange,
  filterAndSortProducts,
  getAllProducts,
  getCategoryBySlug,
  parseOptionalNumber,
  parseSortOption
} from '../../utils/catalog'

export default defineEventHandler((event): CategoryDetailApiResponse => {
  const slug = getRouterParam(event, 'slug')
  if (!slug) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Kategori bilgisi eksik.'
    })
  }

  const category = getCategoryBySlug(slug)
  if (!category) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Belirtilen kategori bulunamadı.'
    })
  }

  const query = getQuery(event)
  const color = typeof query.color === 'string' && query.color.trim() ? query.color.trim() : null
  const minPrice = parseOptionalNumber(query.minPrice)
  const maxPrice = parseOptionalNumber(query.maxPrice)
  const inStock = query.inStock === 'true' || query.inStock === '1'
  const discounted = query.discounted === 'true' || query.discounted === '1'
  const isNew = query.new === 'true' || query.isNew === 'true'
  const sort = parseSortOption(query.sort)

  const categoryProducts = getAllProducts().filter((item) => item.categoryId === category.id)
  const filtered = filterAndSortProducts(categoryProducts, {
    color,
    minPrice,
    maxPrice,
    inStock,
    discounted,
    isNew,
    sort
  })

  return {
    category,
    products: filtered,
    total: filtered.length,
    availableColors: collectColors(categoryProducts),
    priceRange: computePriceRange(categoryProducts)
  }
})
