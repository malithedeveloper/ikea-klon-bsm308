import { Router } from 'express'
import type { ApiResponse, Brand, BrandProductList } from '../../types'
import { listProducts, parseCatalogQuery } from '../lib/catalog'
import { brands, products } from '../lib/data'
import { ApiError } from '../lib/errors'

export const brandsRouter = Router()

brandsRouter.get('/', (_req, res) => {
  const body: ApiResponse<Brand[]> = { data: brands }
  res.json(body)
})

brandsRouter.get('/:slug', (req, res) => {
  const brand = brands.find((entry) => entry.slug === req.params.slug)
  if (!brand) throw new ApiError('NOT_FOUND', 'Seri bulunamadı.')
  const source = products.filter((product) => product.series === brand.name)
  const body: ApiResponse<BrandProductList> = {
    data: { brand, ...listProducts(source, parseCatalogQuery(req.query)) }
  }
  res.json(body)
})
