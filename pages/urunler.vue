<script setup lang="ts">
import type { ProductList } from '~/types'

const catalog = useCatalogStore()
const { filters, apiQueryParams, activeFilterCount, updateFilters, resetFilters } = useProductFilters()
const { data, status, error, refresh } = await useApiData<ProductList>('/products', apiQueryParams)

const heading = computed(() => {
  if (filters.category) return catalog.categoryBySlug(filters.category)?.name ?? 'Ürünler'
  if (filters.discountedOnly) return 'İndirimli Ürünler'
  if (filters.newOnly) return 'Yeni Ürünler'
  return 'Tüm Ürünler'
})

usePageSeo(() => ({
  title: heading.value,
  description: `${heading.value}: fiyat, renk, kategori ve stok durumuna göre filtreleyin.`
}))
</script>

<template>
  <div class="container listing-page">
    <Breadcrumb :items="[{ label: 'IKEA', to: '/' }, { label: heading }]" />
    <header class="listing-page__head"><h1 class="page-title">{{ heading }}</h1></header>
    <ProductListing
      :list="data"
      :loading="status === 'pending'"
      :failed="Boolean(error)"
      :filters="filters"
      :active-filter-count="activeFilterCount"
      :categories="catalog.categories"
      @update="updateFilters"
      @reset="resetFilters"
      @retry="refresh()"
    />
  </div>
</template>
