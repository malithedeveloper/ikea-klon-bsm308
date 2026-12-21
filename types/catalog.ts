// Express API'den gelen, herkese acik katalog verisinin tipleri.

export interface ProductColor {
  name: string
  hex: string
}

export interface ProductDimensions {
  width: number
  depth: number
  height: number
  unit: 'cm'
  weightKg?: number
}

export interface Product {
  id: number
  slug: string
  sku: string
  series: string
  subtitle: string
  name: string
  description: string
  price: number
  originalPrice: number | null
  categoryId: number
  images: string[]
  colors: ProductColor[]
  dimensions: ProductDimensions
  stock: number
  rating: number
  featured: boolean
  isNew: boolean
  material: string
  careInstructions: string
}

export interface Category {
  id: number
  slug: string
  name: string
  shortTitle: string
  description: string
  image: string
  bannerImage: string
  productCount?: number
}

export interface Brand {
  id: number
  slug: string
  name: string
  description: string
  image: string
  productCount?: number
}

export interface CampaignFilter {
  categorySlug?: string
  series?: string
  discounted?: boolean
}

export interface Campaign {
  id: number
  slug: string
  title: string
  summary: string
  description: string
  image: string
  badge: string
  startsAt: string
  endsAt: string
  filter: CampaignFilter
}

export type BannerSlot = 'main' | 'side' | 'bottom'

export interface Banner {
  id: number
  slot: BannerSlot
  title: string
  image: string
  alt: string
  to: string
}

export interface Store {
  id: number
  slug: string
  name: string
  city: string
  district: string
  hours: string
  services: string[]
  description: string
}

export interface Faq {
  id: number
  topic: string
  question: string
  answer: string
}

export type SortOption =
  | 'featured'
  | 'price-asc'
  | 'price-desc'
  | 'name-asc'
  | 'name-desc'
  | 'newest'

export interface ProductFilterState {
  category: string
  minPrice: number | null
  maxPrice: number | null
  color: string
  inStockOnly: boolean
  discountedOnly: boolean
  newOnly: boolean
  sort: SortOption
  page: number
}
