import { Router } from 'express'
import type { ApiResponse, Category, CategoryProductList } from '../../types'
import { listProducts, parseCatalogQuery } from '../lib/catalog'
import { categories, products } from '../lib/data'
import { ApiError } from '../lib/errors'

export const categoriesRouter = Router()

function findCategory(slug: string): Category {
  const category = categories.find((entry) => entry.slug === slug)
  if (!category) throw new ApiError('NOT_FOUND', 'Kategori bulunamadı.')
  return category
}

categoriesRouter.get('/', (_req, res) => {
  const body: ApiResponse<Category[]> = { data: categories }
  res.json(body)
})

categoriesRouter.get('/:slug', (req, res) => {
  const body: ApiResponse<Category> = { data: findCategory(req.params.slug) }
  res.json(body)
})

categoriesRouter.get('/:slug/products', (req, res) => {
  const category = findCategory(req.params.slug)
  const query = { ...parseCatalogQuery(req.query), category: category.slug }
  const body: ApiResponse<CategoryProductList> = { data: { category, ...listProducts(products, query) } }
  res.json(body)
})
