<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { BreadcrumbItem, SearchApiResponse, SortOption } from '../../shared/types'

const route = useRoute()
const router = useRouter()

const currentQuery = computed(() => (typeof route.query.q === 'string' ? route.query.q.trim() : ''))
const localInput = ref(currentQuery.value)
const sortBy = ref<SortOption>('featured')

watch(currentQuery, (nextQ) => {
  localInput.value = nextQ
})

const {
  data: searchData,
  pending,
  error,
  refresh
} = await useFetch<SearchApiResponse>('/api/search', {
  query: computed(() => ({ q: currentQuery.value }))
})

const sortedProducts = computed(() => {
  const list = [...(searchData.value?.products ?? [])]
  switch (sortBy.value) {
    case 'price-asc':
      return list.sort((a, b) => a.price - b.price)
    case 'price-desc':
      return list.sort((a, b) => b.price - a.price)
    case 'name-asc':
      return list.sort((a, b) => a.name.localeCompare(b.name, 'tr'))
    case 'name-desc':
      return list.sort((a, b) => b.name.localeCompare(a.name, 'tr'))
    case 'newest':
      return list.sort((a, b) => Number(b.isNew) - Number(a.isNew) || b.id - a.id)
    default:
      return list
  }
})

const quickTerms = ['Kanepe', 'Masa', 'Sandalye', 'BILLY', 'Lamba', 'Meşe', 'Seramik', 'Yatak']

const submitSearch = () => {
  const trimmed = localInput.value.trim()
  router.push({ path: '/arama', query: trimmed ? { q: trimmed } : {} })
}

const pickQuickTerm = (term: string) => {
  localInput.value = term
  router.push({ path: '/arama', query: { q: term } })
}

useHead(() => ({
  title: currentQuery.value
    ? `"${currentQuery.value}" Arama Sonuçları | IKEA Türkiye Klone`
    : 'Ürün Arama | IKEA Türkiye Klone (BSM308)'
}))

const breadcrumbs: BreadcrumbItem[] = [
  { label: 'IKEA', to: '/' },
  { label: 'Arama' }
]
</script>

<template>
  <div class="container search-page">
    <Breadcrumb :items="breadcrumbs" />

    <header class="search-header">
      <h1 class="search-header__title">
        <template v-if="currentQuery">"{{ currentQuery }}" için arama sonuçları</template>
        <template v-else>Ürün ve Kategori Arama</template>
      </h1>

      <form class="search-page-form" @submit.prevent="submitSearch">
        <label for="page-search-input" class="sr-only">Aramak istediğiniz kelimeyi yazın</label>
        <input
          id="page-search-input"
          v-model="localInput"
          type="search"
          class="search-page-form__input"
          placeholder="Ürün seri adı, kategori veya malzeme yazın (örn. EKTORP, meşe, vazo)"
        >
        <button type="submit" class="btn-ikea-blue search-page-form__btn">
          Ara
        </button>
      </form>

      <div class="quick-terms" aria-label="Örnek arama terimleri">
        <span class="quick-terms__label">Hızlı aramalar:</span>
        <button
          v-for="term in quickTerms"
          :key="term"
          type="button"
          class="quick-term-btn"
          @click="pickQuickTerm(term)"
        >
          {{ term }}
        </button>
      </div>
    </header>

    <EmptyState
      v-if="!currentQuery"
      title="Arama yapmak için bir kelime girin"
      description="Ürün adı, seri adı (EKTORP, BILLY, MALM), renk veya kategori adı yazarak 64 ürün içinde anında arama yapabilirsiniz."
      action-label="Tüm Ürün Kataloğunu Gör"
      action-to="/urunler"
    />

    <template v-else>
      <div
        v-if="searchData?.matchedCategories && searchData.matchedCategories.length > 0"
        class="matched-cats"
      >
        <h2 class="matched-cats__title">Eşleşen Kategoriler</h2>
        <div class="matched-cats__list">
          <NuxtLink
            v-for="cat in searchData.matchedCategories"
            :key="cat.slug"
            :to="`/kategori/${cat.slug}`"
            class="matched-cat-card"
          >
            <img :src="cat.image" :alt="cat.name" width="56" height="56">
            <div>
              <strong>{{ cat.name }}</strong>
              <span>{{ cat.productCount }} ürün</span>
            </div>
          </NuxtLink>
        </div>
      </div>

      <div v-if="!pending && !error && sortedProducts.length > 0" class="search-toolbar">
        <p class="search-toolbar__count price-text">
          Toplam <strong>{{ searchData?.total ?? 0 }}</strong> ürün bulundu
        </p>
        <ProductSort v-model="sortBy" />
      </div>

      <ProductGrid
        :products="sortedProducts"
        :loading="pending"
        :error-message="error ? 'Arama sırasında bir bağlantı hatası oluştu.' : ''"
        :empty-title="`&quot;${currentQuery}&quot; ile eşleşen ürün bulunamadı`"
        empty-description="Yazımı kontrol edebilir, daha genel bir terim deneyebilir veya doğrudan tüm kategorileri inceleyebilirsiniz."
        empty-action-label="Tüm Ürünleri Gör"
        empty-action-to="/urunler"
        @retry="refresh()"
      />
    </template>
  </div>
</template>

<style scoped>
.search-page {
  padding-bottom: 2.5rem;
}

.search-header {
  padding-block: 0.75rem 2rem;
}

.search-header__title {
  margin: 0 0 1rem;
  font-size: clamp(1.625rem, 2.8vw, 2.25rem);
  font-weight: 800;
  color: var(--color-ink);
}

.search-page-form {
  display: flex;
  gap: 0.75rem;
  max-width: 680px;
  flex-wrap: wrap;
}

.search-page-form__input {
  flex: 1;
  min-width: 240px;
  min-height: 48px;
  padding: 0.6rem 1.15rem;
  border: 1.5px solid var(--color-border-strong);
  border-radius: var(--radius-pill);
  background-color: var(--color-surface);
  font-size: 0.9375rem;
}

.search-page-form__input:focus {
  background-color: var(--color-bg);
  border-color: var(--color-ikea-blue);
}

.search-page-form__input::-webkit-search-cancel-button {
  -webkit-appearance: none;
  appearance: none;
}

.search-page-form__btn {
  min-width: 112px;
}

.quick-terms {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1rem;
}

.quick-terms__label {
  font-size: 0.8125rem;
  font-weight: 700;
  color: var(--color-ink-secondary);
}

.quick-term-btn {
  min-height: 36px;
  padding: 0.25rem 0.85rem;
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-pill);
  background-color: var(--color-bg);
  color: var(--color-ink);
  font-size: 0.8125rem;
  font-weight: 600;
}

.quick-term-btn:hover {
  background-color: var(--color-surface);
}

.matched-cats {
  margin-bottom: 2rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid var(--color-border);
}

.matched-cats__title {
  margin: 0 0 0.85rem;
  font-size: 1rem;
  font-weight: 800;
}

.matched-cats__list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
}

.matched-cat-card {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.55rem 1rem 0.55rem 0.55rem;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
}

.matched-cat-card:hover {
  border-color: var(--color-ink);
}

.matched-cat-card img {
  width: 56px;
  height: 56px;
  object-fit: cover;
}

.matched-cat-card div {
  display: flex;
  flex-direction: column;
}

.matched-cat-card span {
  font-size: 0.8125rem;
  color: var(--color-ink-muted);
}

.search-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 1.75rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--color-border);
}

.search-toolbar__count {
  margin: 0;
  font-size: 0.9375rem;
  color: var(--color-ink-secondary);
}
</style>
