import type { ProductDetailApiResponse } from '../../../shared/types'
import { getAllProducts, getCategoryById } from '../../utils/catalog'

export default defineEventHandler((event): ProductDetailApiResponse => {
  const rawId = getRouterParam(event, 'id')
  if (!rawId) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Ürün kimliği belirtilmedi.'
    })
  }

  const allProducts = getAllProducts()
  const numericId = Number(rawId)
  const product = Number.isInteger(numericId)
    ? allProducts.find((item) => item.id === numericId)
    : allProducts.find((item) => item.slug === rawId)

  if (!product) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Aradığınız ürün bulunamadı.'
    })
  }

  const category = getCategoryById(product.categoryId) ?? null
  const relatedProducts = allProducts
    .filter((item) => item.categoryId === product.categoryId && item.id !== product.id)
    .slice(0, 6)

  return {
    product,
    category,
    relatedProducts
  }
})
