<script setup lang="ts">
import type { CategoryProductList } from '~/types'

const slug = String(useRoute().params.slug)
const catalog = useCatalogStore()
const { filters, apiQueryParams, activeFilterCount, updateFilters, resetFilters } = useProductFilters()
const { data, status, error, refresh } = await useApiData<CategoryProductList>(`/categories/${slug}/products`, apiQueryParams)
throwIfNotFound(error.value, 'Kategori bulunamadı')

const category = computed(() => data.value?.category ?? catalog.categoryBySlug(slug))
const title = computed(() => category.value?.name ?? 'Kategori')
const siblings = computed(() => catalog.categories.filter((entry) => entry.slug !== slug))

usePageSeo(() => ({
  title: title.value,
  description: category.value?.description ?? '',
  image: category.value?.bannerImage
}))
</script>

<template>
  <div class="container listing-page">
    <Breadcrumb :items="[{ label: 'IKEA', to: '/' }, { label: 'Ürünler', to: '/urunler' }, { label: title }]" />
    <header class="listing-page__head">
      <h1 class="page-title">{{ title }}</h1>
      <p class="page-lead">{{ category?.description }}</p>
      <nav class="siblings" aria-label="Diğer kategoriler">
        <NuxtLink v-for="entry in siblings" :key="entry.slug" :to="`/kategori/${entry.slug}`" class="siblings__link">{{ entry.name }}</NuxtLink>
      </nav>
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

<style scoped>
.siblings {
  display: flex;
  gap: 0.5rem;
  margin-top: 1.25rem;
  overflow-x: auto;
  scrollbar-width: none;
}

.siblings__link {
  display: inline-flex;
  align-items: center;
  min-height: 40px;
  padding-inline: 1rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-pill);
  white-space: nowrap;
}

.siblings__link:hover {
  border-color: var(--color-ink);
}
</style>
