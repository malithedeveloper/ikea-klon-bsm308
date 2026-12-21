<script setup lang="ts">
import { computed, ref } from 'vue'
import type { BreadcrumbItem, Category, CategoryDetailApiResponse } from '../../../shared/types'

const route = useRoute()
const slug = computed(() => String(route.params.slug ?? ''))
const uiStore = useUiStore()
const { formatPrice } = useCurrency()

const { filters, apiQueryParams, activeFilterCount, updateFilters, resetFilters } =
  useProductFilters(slug.value)

const showMoreInfo = ref(false)

const { data: allCategories } = await useFetch<Category[]>('/api/categories', {
  default: () => []
})

const {
  data: categoryData,
  pending,
  error,
  refresh
} = await useFetch<CategoryDetailApiResponse>(() => `/api/categories/${slug.value}`, {
  query: apiQueryParams
})

const comparedProducts = computed(() => {
  const list = categoryData.value?.products ?? []
  return list.filter((item) => uiStore.compareIds.includes(item.id))
})

useHead(() => ({
  title: categoryData.value
    ? `${categoryData.value.category.name} | IKEA Türkiye Klone (BSM308)`
    : 'Kategori | IKEA Türkiye Klone (BSM308)'
}))

const breadcrumbs = computed<BreadcrumbItem[]>(() => [
  { label: 'IKEA', to: '/' },
  { label: 'Ürünler', to: '/urunler' },
  { label: categoryData.value?.category.name ?? slug.value }
])
</script>

<template>
  <div class="container category-page">
    <Breadcrumb :items="breadcrumbs" />

    <EmptyState
      v-if="error && !pending"
      variant="error"
      title="Kategori bulunamadı"
      description="Aradığınız kategori mevcut değil veya şu anda yüklenemedi. Aşağıdan tüm ürün kataloğuna dönebilirsiniz."
      action-label="Tüm Ürünlere Git"
      action-to="/urunler"
    />

    <template v-else>
      <!-- Referans ikea.com.tr sol hizali kategori basligi ve "Daha Fazla Goster" alani -->
      <header v-if="categoryData?.category" class="category-intro">
        <h1 class="category-intro__title">{{ categoryData.category.name }}</h1>
        <p class="category-intro__desc">{{ categoryData.category.description }}</p>

        <div v-if="showMoreInfo" class="category-intro__extra">
          <p>
            {{ categoryData.category.name }} kategorisindeki tüm ürünleri fiyat aralığına, renk seçeneğine
            ve stok durumuna göre filtreleyebilir; ürün kartlarına tıklayarak detaylı ölçü ve malzeme
            bilgilerini inceleyebilirsiniz.
          </p>
          <div class="sibling-cats" aria-label="Diğer kategoriler">
            <NuxtLink
              v-for="cat in allCategories"
              :key="cat.slug"
              :to="`/kategori/${cat.slug}`"
              class="sibling-cat-pill"
              :class="{ 'sibling-cat-pill--active': cat.slug === slug }"
            >
              {{ cat.name }}
            </NuxtLink>
          </div>
        </div>

        <button
          type="button"
          class="more-toggle-btn"
          :aria-expanded="showMoreInfo"
          @click="showMoreInfo = !showMoreInfo"
        >
          {{ showMoreInfo ? 'Daha Az Göster' : 'Daha Fazla Göster' }}
        </button>
      </header>

      <ProductFilters
        :filters="filters"
        :available-colors="categoryData?.availableColors ?? []"
        :price-bounds="categoryData?.priceRange ?? { min: 0, max: 50000 }"
        :total-results="categoryData?.total ?? 0"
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
            <span>{{ item.colors.length }} renk seçeneği · {{ item.stock > 0 ? `Stokta (${item.stock})` : 'Stokta yok' }}</span>
          </div>
        </div>
      </section>

      <ProductGrid
        :products="categoryData?.products ?? []"
        :loading="pending"
        empty-title="Bu filtrelerle eşleşen ürün yok"
        empty-description="Fiyat aralığını genişleterek veya renk filtresini kaldırarak kategorideki tüm ürünleri görebilirsiniz."
        empty-action-label="Filtreleri Temizle"
        @retry="refresh()"
        @empty-action="resetFilters()"
      />
    </template>
  </div>
</template>

<style scoped>
.category-page {
  padding-bottom: 2.5rem;
}

.category-intro {
  padding-block: 1.5rem 2.25rem;
  max-width: 740px;
}

.category-intro__title {
  margin: 0;
  font-size: clamp(1.875rem, 3vw, 2.25rem);
  font-weight: 800;
  line-height: 1.15;
  color: var(--color-ink);
}

.category-intro__desc {
  margin: 1rem 0 0;
  font-size: 0.875rem;
  line-height: 1.65;
  color: var(--color-ink-secondary);
}

.category-intro__extra {
  margin-top: 0.85rem;
  font-size: 0.875rem;
  color: var(--color-ink-secondary);
}

.category-intro__extra p {
  margin: 0 0 0.85rem;
}

.more-toggle-btn {
  margin-top: 1.15rem;
  min-height: 44px;
  padding: 0.45rem 1.35rem;
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-pill);
  background-color: var(--color-bg);
  color: var(--color-ink);
  font-size: 0.8125rem;
  font-weight: 700;
}

.more-toggle-btn:hover {
  border-color: var(--color-ink);
  background-color: var(--color-surface);
}

.sibling-cats {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.sibling-cat-pill {
  display: inline-flex;
  align-items: center;
  min-height: 36px;
  padding: 0.25rem 0.9rem;
  border-radius: var(--radius-pill);
  background-color: var(--color-surface);
  color: var(--color-ink);
  font-size: 0.8125rem;
  font-weight: 700;
}

.sibling-cat-pill--active {
  background-color: var(--color-ink);
  color: var(--color-white);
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
