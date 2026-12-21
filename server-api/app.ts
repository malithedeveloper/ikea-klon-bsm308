import cors from 'cors'
import express, { type ErrorRequestHandler, type Express } from 'express'
import type { ApiErrorBody } from '../types'
import { ApiError } from './lib/errors'
import { brandsRouter } from './routes/brands'
import { campaignsRouter } from './routes/campaigns'
import { categoriesRouter } from './routes/categories'
import { contentRouter } from './routes/content'
import { productsRouter } from './routes/products'
import { searchRouter } from './routes/search'

// Express, hata ara katmanini dort parametresinden tanir; next kullanilmasa da kalmalidir.
const handleError: ErrorRequestHandler = (error: unknown, _req, res, _next) => {
  const known = error instanceof ApiError ? error : new ApiError('INTERNAL_ERROR', 'Sunucuda bir hata oluştu.')
  if (known.code === 'INTERNAL_ERROR') console.error(error)
  const body: ApiErrorBody = { error: { code: known.code, message: known.message } }
  res.status(known.status).json(body)
}

export function createApp(): Express {
  const app = express()
  const origins = (process.env.API_CORS_ORIGINS ?? 'http://localhost:3000,http://127.0.0.1:3000').split(',')
  app.disable('x-powered-by')
  app.use(cors({ origin: origins, methods: ['GET'] }))

  app.get('/api/health', (_req, res) => {
    res.json({ data: { status: 'ok' } })
  })
  app.use('/api/products', productsRouter)
  app.use('/api/categories', categoriesRouter)
  app.use('/api/brands', brandsRouter)
  app.use('/api/campaigns', campaignsRouter)
  app.use('/api/search', searchRouter)
  app.use('/api', contentRouter)

  app.use((req) => {
    throw new ApiError('NOT_FOUND', `${req.method} ${req.path} adresi bulunamadı.`)
  })
  app.use(handleError)
  return app
}
