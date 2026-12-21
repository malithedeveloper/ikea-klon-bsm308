import type { Brand, Campaign, Category, Product, ProductColor } from './catalog'

// Express API'nin tum basarili yanitlari { data }, hatalari { error } zarfiyla doner.
export interface ApiResponse<T> {
  data: T
}

export type ApiErrorCode = 'BAD_REQUEST' | 'NOT_FOUND' | 'INTERNAL_ERROR'

export interface ApiErrorBody {
  error: {
    code: ApiErrorCode
    message: string
  }
}

export interface Pagination {
  page: number
  pageSize: number
  totalItems: number
  totalPages: number
}

export interface PriceRange {
  min: number
  max: number
}

export interface ProductList {
  items: Product[]
  pagination: Pagination
  availableColors: ProductColor[]
  priceRange: PriceRange
}

export interface ProductDetail {
  product: Product
  category: Category | null
  brand: Brand | null
}

export interface CategoryProductList extends ProductList {
  category: Category
}

export interface BrandProductList extends ProductList {
  brand: Brand
}

export interface CampaignProductList extends ProductList {
  campaign: Campaign
}

export interface SearchResult extends ProductList {
  query: string
  matchedCategories: Category[]
}

export interface SearchSuggestions {
  query: string
  total: number
  products: Product[]
  categories: Category[]
}
