import type { SelectOption, SortOption } from '~/types'

export const SORT_OPTIONS: SelectOption<SortOption>[] = [
  { value: 'featured', label: 'Öne Çıkanlar' },
  { value: 'price-asc', label: 'Fiyat: Düşükten Yükseğe' },
  { value: 'price-desc', label: 'Fiyat: Yüksekten Düşüğe' },
  { value: 'name-asc', label: 'Ürün Adı: A-Z' },
  { value: 'name-desc', label: 'Ürün Adı: Z-A' },
  { value: 'newest', label: 'En Yeni Ürünler' }
]
