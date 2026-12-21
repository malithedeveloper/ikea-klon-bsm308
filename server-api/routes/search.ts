import { Router } from 'express'
import type { ApiResponse, SearchResult, SearchSuggestions } from '../../types'
import { listProducts, parseCatalogQuery, readLimit } from '../lib/catalog'
import { searchCatalog } from '../lib/search'

export const searchRouter = Router()

const readTerm = (raw: unknown): string => (typeof raw === 'string' ? raw.trim().slice(0, 100) : '')

searchRouter.get('/', (req, res) => {
  const query = readTerm(req.query.q)
  const found = searchCatalog(query)
  const body: ApiResponse<SearchResult> = {
    data: {
      query,
      matchedCategories: found.categories,
      ...listProducts(found.products, parseCatalogQuery(req.query), true)
    }
  }
  res.json(body)
})

searchRouter.get('/suggestions', (req, res) => {
  const query = readTerm(req.query.q)
  const found = searchCatalog(query)
  const body: ApiResponse<SearchSuggestions> = {
    data: {
      query,
      total: found.products.length,
      products: found.products.slice(0, readLimit(req.query, 5)),
      categories: found.categories.slice(0, 4)
    }
  }
  res.json(body)
})
