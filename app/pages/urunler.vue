<script setup lang="ts">
import { computed } from 'vue'
import type { BreadcrumbItem, Category, ProductsApiResponse } from '../../shared/types'

const { filters, apiQueryParams, activeFilterCount, updateFilters, resetFilters } =
  useProductFilters()
const uiStore = useUiStore()
const { formatPrice } = useCurrency()

const { data: categories } = await useFetch<Category[]>('/api/categories', {
  default: () => []
})

const {
  data: productsRes,
  pending,
  error,
  refresh
} = await useFetch<ProductsApiResponse>('/api/products', {
  query: apiQueryParams
})

const comparedProducts = computed(() => {
  const list = productsRes.value?.items ?? []
  return list.filter((item) => uiStore.compareIds.includes(item.id))
})

const pageHeading = computed(() => {
  if (filters.discountedOnly && !filters.newOnly) return 'İndirimli Ürünler'
  if (filters.newOnly && !filters.discountedOnly) return 'Yeni Ürünler'
  if (filters.category) {
    const found = categories.value.find((c) => c.slug === filters.category)
    if (found) return `${found.name}`
  }
  return 'Tüm Ürünler'
})

useHead(() => ({
  title: `${pageHeading.value} | IKEA Türkiye Klone (BSM308)`
}))

const breadcrumbs = computed<BreadcrumbItem[]>(() => [
  { label: 'IKEA', to: '/' },
  { label: pageHeading.value }
])
</script>

<template>
  <div class="container catalog-page">
    <Breadcrumb :items="breadcrumbs" />

    <header class="catalog-header">
      <h1 class="catalog-header__title">{{ pageHeading }}</h1>
      <p class="catalog-header__desc">
        8 farklı kategoride yer alan tüm 64 örnek ürünü fiyat, renk, stok ve sıralama seçenekleriyle
        filtreleyerek inceleyebilirsiniz.
      </p>
    </header>

    <ProductFilters
      :filters="filters"
      :available-colors="productsRes?.availableColors ?? []"
      :categories="categories"
      :show-category-filter="true"
      :price-bounds="productsRes?.priceRange ?? { min: 0, max: 50000 }"
      :total-results="productsRes?.total ?? 0"
      :active-filter-count="activeFilterCount"
      @update="updateFilters"
      @reset="resetFilters"
    />

    <section
      v-if="uiStore.compareMode && comparedProducts.length > 0"
      class="compare-tray"
      aria-label="Seçili ürün karşılaştırması"
    >
      <div class="compare-tray__head">
        <strong>Karşılaştırılan Ürünler ({{ comparedProducts.length }} / 3)</strong>
        <button type="button" class="compare-tray__clear" @click="uiStore.clearCompare()">
          Karşılaştırmayı Kapat
        </button>
      </div>
      <div class="compare-tray__grid">
        <div v-for="item in comparedProducts" :key="item.id" class="compare-item">
          <NuxtLink :to="`/urun/${item.id}`" class="compare-item__name">{{ item.series }}</NuxtLink>
          <span class="price-text">{{ formatPrice(item.price) }}</span>
          <span>{{ item.dimensions.width }}×{{ item.dimensions.depth }}×{{ item.dimensions.height }} cm</span>
          <span>{{ item.colors.length }} renk · {{ item.stock > 0 ? `Stokta (${item.stock})` : 'Stokta yok' }}</span>
        </div>
      </div>
    </section>

    <ProductGrid
      :products="productsRes?.items ?? []"
      :loading="pending"
      :error-message="error ? 'Ürün listesi getirilirken bir hata oluştu.' : ''"
      empty-title="Seçili filtrelere uygun ürün bulunamadı"
      empty-description="Farklı bir fiyat aralığı, renk veya kategori seçerek sonuçları genişletebilirsiniz."
      empty-action-label="Filtreleri Temizle"
      @retry="refresh()"
      @empty-action="resetFilters()"
    />
  </div>
</template>

<style scoped>
.catalog-page {
  padding-bottom: 2.5rem;
}

.catalog-header {
  padding-block: 1.5rem 2rem;
  max-width: 720px;
}

.catalog-header__title {
  margin: 0;
  font-size: clamp(1.875rem, 3vw, 2.25rem);
  font-weight: 800;
  line-height: 1.15;
  color: var(--color-ink);
}

.catalog-header__desc {
  margin: 0.85rem 0 0;
  font-size: 0.875rem;
  line-height: 1.65;
  color: var(--color-ink-secondary);
}

.compare-tray {
  margin-bottom: 2rem;
  padding: 1.15rem 1.25rem;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border-strong);
}

.compare-tray__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 0.85rem;
}

.compare-tray__clear {
  border: 0;
  background: transparent;
  color: var(--color-ikea-blue);
  font-size: 0.8125rem;
  font-weight: 700;
  text-decoration: underline;
}

.compare-tray__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
}

.compare-item {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 0.75rem;
  background-color: var(--color-bg);
  border: 1px solid var(--color-border);
  font-size: 0.8125rem;
}

.compare-item__name {
  font-weight: 800;
  font-size: 0.875rem;
  text-decoration: underline;
}
</style>
