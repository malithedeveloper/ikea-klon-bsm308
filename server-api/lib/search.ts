import type { Category, Product } from '../../types'
import { normalizeTurkish } from './catalog'
import { categories, products } from './data'

export interface SearchMatches {
  products: Product[]
  categories: Category[]
}

export function searchCatalog(rawQuery: string): SearchMatches {
  const term = normalizeTurkish(rawQuery)
  const tokens = term.split(/\s+/).filter(Boolean)
  if (tokens.length === 0) return { products: [], categories: [] }

  const matchedCategories = categories.filter((category) => {
    const text = normalizeTurkish(`${category.name} ${category.shortTitle}`)
    return tokens.every((token) => text.includes(token))
  })
  const matchedIds = new Set(matchedCategories.map((category) => category.id))
  const categoryNames = new Map(categories.map((category) => [category.id, category.name]))

  const scored = products.flatMap((product) => {
    const title = normalizeTurkish(`${product.series} ${product.name} ${product.subtitle}`)
    const details = normalizeTurkish(
      [
        product.description,
        product.sku,
        product.material,
        categoryNames.get(product.categoryId) ?? '',
        ...product.colors.map((color) => color.name)
      ].join(' ')
    )
    if (!tokens.every((token) => title.includes(token) || details.includes(token))) return []

    let score = 1
    if (title.includes(term)) score += 6
    if (normalizeTurkish(product.series).startsWith(term)) score += 5
    if (matchedIds.has(product.categoryId)) score += 2
    return [{ product, score }]
  })

  scored.sort((a, b) => b.score - a.score || Number(b.product.featured) - Number(a.product.featured))
  return { products: scored.map((entry) => entry.product), categories: matchedCategories }
}
