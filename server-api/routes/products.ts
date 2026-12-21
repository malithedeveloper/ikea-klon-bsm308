import { Router } from 'express'
import type { ApiResponse, Product, ProductDetail, ProductList } from '../../types'
import { listProducts, parseCatalogQuery, readLimit } from '../lib/catalog'
import { brands, categories, products } from '../lib/data'
import { ApiError } from '../lib/errors'

export const productsRouter = Router()

function findProduct(idOrSlug: string): Product {
  const product = products.find((entry) => String(entry.id) === idOrSlug || entry.slug === idOrSlug)
  if (!product) throw new ApiError('NOT_FOUND', 'Ürün bulunamadı.')
  return product
}

productsRouter.get('/', (req, res) => {
  const body: ApiResponse<ProductList> = { data: listProducts(products, parseCatalogQuery(req.query)) }
  res.json(body)
})

productsRouter.get('/:id', (req, res) => {
  const product = findProduct(req.params.id)
  const body: ApiResponse<ProductDetail> = {
    data: {
      product,
      category: categories.find((entry) => entry.id === product.categoryId) ?? null,
      brand: brands.find((entry) => entry.name === product.series) ?? null
    }
  }
  res.json(body)
})

productsRouter.get('/:id/related', (req, res) => {
  const product = findProduct(req.params.id)
  const others = products.filter((entry) => entry.id !== product.id)
  // Once ayni serideki, sonra ayni kategorideki urunler gelir.
  const related = new Set([
    ...others.filter((entry) => entry.series === product.series),
    ...others.filter((entry) => entry.categoryId === product.categoryId)
  ])
  const body: ApiResponse<Product[]> = { data: [...related].slice(0, readLimit(req.query, 8)) }
  res.json(body)
})
