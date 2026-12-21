<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue'
import type { SearchApiResponse } from '../../shared/types'

const router = useRouter()
const route = useRoute()
const { formatPrice } = useCurrency()

const containerRef = ref<HTMLElement | null>(null)
const query = ref(typeof route.query.q === 'string' ? route.query.q : '')
const isOpen = ref(false)
const isLoading = ref(false)
const results = ref<SearchApiResponse | null>(null)

let debounceTimer: ReturnType<typeof setTimeout> | null = null

watch(
  () => route.query.q,
  (nextQ) => {
    if (route.path === '/arama') {
      query.value = typeof nextQ === 'string' ? nextQ : ''
    }
  }
)

watch(query, (nextVal) => {
  const trimmed = nextVal.trim()
  if (debounceTimer) clearTimeout(debounceTimer)

  if (trimmed.length < 2) {
    results.value = null
    isLoading.value = false
    return
  }

  isLoading.value = true
  debounceTimer = setTimeout(async () => {
    try {
      results.value = await $fetch<SearchApiResponse>('/api/search', {
        query: { q: trimmed, limit: 5 }
      })
    } catch {
      results.value = null
    } finally {
      isLoading.value = false
    }
  }, 200)
})

const submitSearch = () => {
  const trimmed = query.value.trim()
  if (!trimmed) return
  isOpen.value = false
  router.push({ path: '/arama', query: { q: trimmed } })
}

const clearQuery = () => {
  query.value = ''
  results.value = null
  isOpen.value = false
}

const closeDropdown = () => {
  isOpen.value = false
}

const handleDocumentClick = (event: MouseEvent) => {
  if (!containerRef.value) return
  if (!containerRef.value.contains(event.target as Node)) {
    isOpen.value = false
  }
}

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') {
    isOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleDocumentClick)
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('click', handleDocumentClick)
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <div ref="containerRef" class="search-bar" role="search">
    <form class="search-bar__form" @submit.prevent="submitSearch">
      <button
        type="submit"
        class="search-bar__icon-btn"
        aria-label="Aramayı başlat"
      >
        <span class="ikea-icon ikea-icon--search search-bar__glyph" aria-hidden="true" />
      </button>

      <label for="global-product-search" class="sr-only">Ürün Ara</label>
      <input
        id="global-product-search"
        v-model="query"
        type="search"
        class="search-bar__input"
        placeholder="Ürün Ara"
        autocomplete="off"
        @focus="isOpen = true"
      >

      <button
        v-if="query.length > 0"
        type="button"
        class="search-bar__clear-btn"
        aria-label="Arama metnini temizle"
        @click="clearQuery"
      >
        <span class="ikea-icon ikea-icon--close" aria-hidden="true" />
      </button>
    </form>

    <Transition name="ikea-dropdown">
      <div
        v-if="isOpen && query.trim().length >= 2"
        class="search-dropdown"
        role="region"
        aria-label="Arama önerileri"
      >
      <LoadingSpinner v-if="isLoading" compact label="Öneriler aranıyor..." />

      <template v-else-if="results && (results.products.length > 0 || results.matchedCategories.length > 0)">
        <div v-if="results.matchedCategories.length > 0" class="search-dropdown__section">
          <p class="search-dropdown__heading">Kategoriler</p>
          <div class="search-dropdown__cats">
            <NuxtLink
              v-for="cat in results.matchedCategories"
              :key="cat.slug"
              :to="`/kategori/${cat.slug}`"
              class="search-cat-link"
              @click="closeDropdown"
            >
              {{ cat.name }}
            </NuxtLink>
          </div>
        </div>

        <div v-if="results.products.length > 0" class="search-dropdown__section">
          <p class="search-dropdown__heading">Ürünler ({{ results.total }} sonuç)</p>
          <ul class="search-product-list">
            <li v-for="item in results.products" :key="item.id">
              <NuxtLink
                :to="`/urun/${item.id}`"
                class="search-product-item"
                @click="closeDropdown"
              >
                <img
                  :src="item.images[0]"
                  :alt="item.name"
                  class="search-product-item__thumb"
                  width="48"
                  height="48"
                >
                <div class="search-product-item__text">
                  <span class="search-product-item__series">{{ item.series }}</span>
                  <span class="search-product-item__sub">{{ item.subtitle }}</span>
                </div>
                <span class="search-product-item__price price-text">
                  {{ formatPrice(item.price) }}
                </span>
              </NuxtLink>
            </li>
          </ul>
        </div>

        <button
          type="button"
          class="search-dropdown__all-btn"
          @click="submitSearch"
        >
          "{{ query.trim() }}" için tüm {{ results.total }} sonucu gör
        </button>
      </template>

      <div v-else class="search-dropdown__empty">
        <p>"{{ query.trim() }}" için eşleşen ürün bulunamadı.</p>
        <NuxtLink to="/urunler" class="search-dropdown__browse" @click="closeDropdown">
          Tüm ürünleri incele
        </NuxtLink>
      </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.search-bar {
  position: relative;
  width: 100%;
}

.search-bar__form {
  display: flex;
  align-items: center;
  height: 54px;
  padding-inline: 0.4rem;
  border-radius: 800px;
  background-color: var(--color-surface);
  border: 2px solid transparent;
  transition: background-color var(--transition-fast), border-color var(--transition-fast);
}

.search-bar__form:hover {
  background-color: var(--color-surface-hover);
}

.search-bar__form:focus-within {
  background-color: var(--color-bg);
  border-color: var(--color-ikea-blue);
}

.search-bar__icon-btn,
.search-bar__clear-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: var(--radius-full);
  background: transparent;
  color: var(--color-ink);
  flex-shrink: 0;
}

.search-bar__glyph {
  font-size: 1.3rem;
}

.search-bar__input {
  flex: 1;
  min-width: 0;
  height: 44px;
  border: 0;
  background: transparent;
  font-size: 1rem;
  color: var(--color-ink);
  outline: none;
}

.search-bar__input::placeholder {
  color: var(--color-ink-muted);
}

.search-bar__input::-webkit-search-cancel-button {
  -webkit-appearance: none;
  appearance: none;
}

.search-dropdown {
  position: absolute;
  top: calc(100% + 0.5rem);
  left: 0;
  right: 0;
  z-index: 800;
  background-color: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-popover);
  overflow: hidden;
}

.search-dropdown__section {
  padding: 0.9rem 1rem;
  border-bottom: 1px solid var(--color-border);
}

.search-dropdown__heading {
  margin: 0 0 0.6rem;
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--color-ink-muted);
}

.search-dropdown__cats {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.search-cat-link {
  display: inline-flex;
  align-items: center;
  min-height: 36px;
  padding: 0.25rem 0.85rem;
  border-radius: var(--radius-pill);
  background-color: var(--color-surface);
  font-size: 0.8125rem;
  font-weight: 700;
  transition: background-color 180ms ease, color 180ms ease;
}

.search-cat-link:hover {
  background-color: var(--color-ink);
  color: var(--color-white);
}

.search-product-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.search-product-item {
  display: grid;
  grid-template-columns: 48px minmax(0, 1fr) auto;
  align-items: center;
  gap: 0.75rem;
  padding: 0.45rem;
  border-radius: var(--radius-sm);
  transition: background-color 180ms ease;
}

.search-product-item:hover {
  background-color: var(--color-surface);
}

.search-product-item__thumb {
  width: 48px;
  height: 48px;
  object-fit: cover;
  background-color: var(--color-surface);
}

.search-product-item__text {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.search-product-item__series {
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--color-ink);
}

.search-product-item__sub {
  font-size: 0.8125rem;
  color: var(--color-ink-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.search-product-item__price {
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--color-ink);
  white-space: nowrap;
}

.search-dropdown__all-btn {
  display: block;
  width: 100%;
  min-height: 46px;
  padding: 0.7rem 1rem;
  border: 0;
  background-color: var(--color-surface);
  color: var(--color-ikea-blue);
  font-size: 0.875rem;
  font-weight: 700;
  text-align: center;
}

.search-dropdown__all-btn:hover {
  background-color: var(--color-surface-hover);
}

.search-dropdown__empty {
  padding: 1.25rem 1rem;
  text-align: center;
  font-size: 0.875rem;
  color: var(--color-ink-secondary);
}

.search-dropdown__empty p {
  margin: 0 0 0.5rem;
}

.search-dropdown__browse {
  color: var(--color-ikea-blue);
  font-weight: 700;
  text-decoration: underline;
}

@media (max-width: 767px) {
  .search-bar__form {
    height: 48px;
  }

  .search-bar__input {
    font-size: 0.9375rem;
  }
}
</style>
