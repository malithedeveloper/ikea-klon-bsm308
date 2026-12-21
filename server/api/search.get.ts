import type { SearchApiResponse } from '../../shared/types'
import {
  getAllCategories,
  getAllProducts,
  normalizeTurkish
} from '../utils/catalog'

export default defineEventHandler((event): SearchApiResponse => {
  const query = getQuery(event)
  const rawQuery = typeof query.q === 'string' ? query.q.trim() : ''
  const limitRaw = Number(query.limit)
  const limit = Number.isFinite(limitRaw) && limitRaw > 0 ? limitRaw : null

  if (!rawQuery) {
    return {
      query: '',
      total: 0,
      products: [],
      matchedCategories: []
    }
  }

  const normalizedTerm = normalizeTurkish(rawQuery)
  const tokens = normalizedTerm.split(/\s+/).filter(Boolean)
  const categories = getAllCategories()
  const categoryNameById = new Map<number, string>(
    categories.map((cat) => [cat.id, normalizeTurkish(`${cat.name} ${cat.shortTitle}`)])
  )

  const matchedCategories = categories.filter((cat) => {
    const haystack = normalizeTurkish(`${cat.name} ${cat.shortTitle} ${cat.description}`)
    return tokens.every((token) => haystack.includes(token))
  })

  const matchedCategoryIds = new Set(matchedCategories.map((cat) => cat.id))

  // Seri adi veya urun adi eslesmelerini aciklama eslesmelerinin onune alir.
  const scored = getAllProducts()
    .map((product) => {
      const titleText = normalizeTurkish(`${product.series} ${product.name} ${product.subtitle}`)
      const detailText = normalizeTurkish(
        `${product.description} ${product.sku} ${product.material} ${product.colors.map((c) => c.name).join(' ')} ${categoryNameById.get(product.categoryId) ?? ''}`
      )
      const fullText = `${titleText} ${detailText}`

      if (!tokens.every((token) => fullText.includes(token))) {
        return null
      }

      let score = 1
      if (titleText.includes(normalizedTerm)) score += 6
      if (normalizeTurkish(product.series).startsWith(normalizedTerm)) score += 5
      if (matchedCategoryIds.has(product.categoryId)) score += 2
      return { product, score }
    })
    .filter((entry): entry is { product: ReturnType<typeof getAllProducts>[number]; score: number } => entry !== null)
    .sort((a, b) => b.score - a.score || Number(b.product.featured) - Number(a.product.featured))
    .map((entry) => entry.product)

  return {
    query: rawQuery,
    total: scored.length,
    products: limit ? scored.slice(0, limit) : scored,
    matchedCategories
  }
})
