<script setup lang="ts">
import type { SearchResult } from '~/types'

const QUICK_TERMS = ['Kanepe', 'Masa', 'Sandalye', 'BILLY', 'Lamba', 'Meşe', 'Seramik', 'Yatak']

const route = useRoute()
const term = computed(() => (typeof route.query.q === 'string' ? route.query.q.trim() : ''))
const input = ref(term.value)
watch(term, (value) => {
  input.value = value
})

const { filters, apiQueryParams, activeFilterCount, updateFilters, resetFilters } = useProductFilters()
const query = computed(() => ({ ...apiQueryParams.value, q: term.value }))
const { data, status, error, refresh } = await useApiData<SearchResult>('/search', query)

const search = (value: string) => navigateTo({ path: '/arama', query: value.trim() ? { q: value.trim() } : {} })

usePageSeo(() => ({
  title: term.value ? `"${term.value}" arama sonuçları` : 'Ürün Arama',
  description: 'Ürün, seri, renk veya malzeme adıyla katalogda arama yapın.'
}))
useSeoMeta({ robots: 'noindex' })
</script>

<template>
  <div class="container listing-page">
    <Breadcrumb :items="[{ label: 'IKEA', to: '/' }, { label: 'Arama' }]" />
    <header class="listing-page__head">
      <h1 class="page-title">{{ term ? `"${term}" için ${data?.pagination.totalItems ?? 0} sonuç` : 'Ne arıyorsunuz?' }}</h1>
      <SearchBar v-model="input" input-id="page-search" placeholder="Ürün, seri veya malzeme ara" class="search-page__bar" @search="search(input)" />
      <div class="search-page__terms" aria-label="Örnek aramalar">
        <button v-for="entry in QUICK_TERMS" :key="entry" type="button" class="text-link" @click="search(entry)">{{ entry }}</button>
      </div>
      <p v-if="data?.matchedCategories.length">
        Kategoriler:
        <NuxtLink v-for="category in data.matchedCategories" :key="category.slug" :to="`/kategori/${category.slug}`" class="text-link search-page__cat">
          {{ category.name }}
        </NuxtLink>
      </p>
    </header>
    <ProductListing
      v-if="term"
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
.search-page__bar {
  max-width: 640px;
  margin-top: 1.25rem;
}

.search-page__terms {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.25rem;
  margin-top: 1rem;
}

.search-page__cat {
  margin-left: 0.75rem;
}
</style>
