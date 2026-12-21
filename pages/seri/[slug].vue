<script setup lang="ts">
import type { BrandProductList } from '~/types'

const slug = String(useRoute().params.slug)
const { filters, apiQueryParams, activeFilterCount, updateFilters, resetFilters } = useProductFilters()
const { data, status, error, refresh } = await useApiData<BrandProductList>(`/brands/${slug}`, apiQueryParams)
throwIfNotFound(error.value, 'Seri bulunamadı')

const title = computed(() => (data.value ? `${data.value.brand.name} serisi` : 'Seri'))
usePageSeo(() => ({
  title: title.value,
  description: data.value?.brand.description ?? '',
  image: data.value?.brand.image
}))
</script>

<template>
  <div class="container listing-page">
    <Breadcrumb :items="[{ label: 'IKEA', to: '/' }, { label: 'Seriler', to: '/seri' }, { label: title }]" />
    <header class="listing-page__head">
      <h1 class="page-title">{{ title }}</h1>
      <p class="page-lead">{{ data?.brand.description }}</p>
    </header>
    <ProductListing
      :list="data"
      :loading="status === 'pending'"
      :failed="Boolean(error)"
      :filters="filters"
      :active-filter-count="activeFilterCount"
      @update="updateFilters"
      @reset="resetFilters"
      @retry="refresh()"
    />
  </div>
</template>
