import { readFileSync } from 'node:fs'
import type { Banner, Brand, Campaign, Category, Faq, Product, Store } from '../../types'

const load = <T>(name: string): T[] =>
  JSON.parse(readFileSync(new URL(`../data/${name}.json`, import.meta.url), 'utf8')) as T[]

export const products = load<Product>('products')
export const campaigns = load<Campaign>('campaigns')
export const banners = load<Banner>('banners')
export const stores = load<Store>('stores')
export const faqs = load<Faq>('faqs')

export const categories = load<Category>('categories').map((category) => ({
  ...category,
  productCount: products.filter((product) => product.categoryId === category.id).length
}))

export const brands = load<Brand>('brands').map((brand) => ({
  ...brand,
  productCount: products.filter((product) => product.series === brand.name).length
}))
