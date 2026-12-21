import { Router } from 'express'
import type { ApiResponse, Banner, Faq, Store } from '../../types'
import { banners, faqs, stores } from '../lib/data'
import { ApiError } from '../lib/errors'

export const contentRouter = Router()

contentRouter.get('/banners', (_req, res) => {
  const body: ApiResponse<Banner[]> = { data: banners }
  res.json(body)
})

contentRouter.get('/faqs', (_req, res) => {
  const body: ApiResponse<Faq[]> = { data: faqs }
  res.json(body)
})

contentRouter.get('/stores', (req, res) => {
  const city = typeof req.query.city === 'string' ? req.query.city : ''
  const body: ApiResponse<Store[]> = { data: city ? stores.filter((store) => store.city === city) : stores }
  res.json(body)
})

contentRouter.get('/stores/:slug', (req, res) => {
  const store = stores.find((entry) => entry.slug === req.params.slug)
  if (!store) throw new ApiError('NOT_FOUND', 'Mağaza bulunamadı.')
  const body: ApiResponse<Store> = { data: store }
  res.json(body)
})
