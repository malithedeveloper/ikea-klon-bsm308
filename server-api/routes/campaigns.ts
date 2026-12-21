import { Router } from 'express'
import type { ApiResponse, Campaign, CampaignFilter, CampaignProductList, Product } from '../../types'
import { isDiscounted, listProducts, parseCatalogQuery } from '../lib/catalog'
import { campaigns, categories, products } from '../lib/data'
import { ApiError } from '../lib/errors'

export const campaignsRouter = Router()

function campaignProducts(filter: CampaignFilter): Product[] {
  const categoryId = categories.find((entry) => entry.slug === filter.categorySlug)?.id
  return products.filter(
    (product) =>
      (!filter.categorySlug || product.categoryId === categoryId) &&
      (!filter.series || product.series === filter.series) &&
      (!filter.discounted || isDiscounted(product))
  )
}

campaignsRouter.get('/', (_req, res) => {
  const body: ApiResponse<Campaign[]> = { data: campaigns }
  res.json(body)
})

campaignsRouter.get('/:slug', (req, res) => {
  const campaign = campaigns.find((entry) => entry.slug === req.params.slug)
  if (!campaign) throw new ApiError('NOT_FOUND', 'Kampanya bulunamadı.')
  const body: ApiResponse<CampaignProductList> = {
    data: { campaign, ...listProducts(campaignProducts(campaign.filter), parseCatalogQuery(req.query)) }
  }
  res.json(body)
})
