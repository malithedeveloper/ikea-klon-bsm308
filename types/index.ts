// Uygulama genelinde frontend ve Nitro server API arasinda paylasilan veri tipleri.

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

export interface CartItem {
  productId: number
  slug: string
  series: string
  name: string
  subtitle: string
  price: number
  originalPrice: number | null
  image: string
  selectedColor: string
  quantity: number
  stock: number
}

export interface BreadcrumbItem {
  label: string
  to?: string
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
}

export interface ProductsApiResponse {
  items: Product[]
  total: number
  availableColors: ProductColor[]
  priceRange: {
    min: number
    max: number
  }
  appliedFilters: {
    category: string | null
    color: string | null
    minPrice: number | null
    maxPrice: number | null
    inStock: boolean
    discounted: boolean
    isNew: boolean
    featured: boolean
    sort: SortOption
  }
}

export interface ProductDetailApiResponse {
  product: Product
  category: Category | null
  relatedProducts: Product[]
}

export interface CategoryDetailApiResponse {
  category: Category
  products: Product[]
  total: number
  availableColors: ProductColor[]
  priceRange: {
    min: number
    max: number
  }
}

export interface SearchApiResponse {
  query: string
  total: number
  products: Product[]
  matchedCategories: Category[]
}
