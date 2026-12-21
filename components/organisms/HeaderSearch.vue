<script setup lang="ts">
import type { SearchSuggestions } from '~/types'

const route = useRoute()
const api = useApi()

const root = ref<HTMLElement | null>(null)
const text = ref(typeof route.query.q === 'string' ? route.query.q : '')
const debounced = useDebounce(text, 250)
const isOpen = ref(false)
const result = ref<SearchSuggestions | null>(null)
const failed = ref(false)

const term = computed(() => text.value.trim())

watch(debounced, async (value) => {
  const query = value.trim()
  if (query.length < 2) {
    result.value = null
    return
  }
  try {
    const next = await api<SearchSuggestions>('/search/suggestions', { q: query, limit: 5 })
    // Yavas gelen eski yanit, kullanicinin yazdigi yeni kelimenin sonucunu ezmesin.
    if (term.value === query) result.value = next
    failed.value = false
  } catch {
    failed.value = true
  }
})

const close = () => {
  isOpen.value = false
}

const submit = () => {
  if (!term.value) return
  close()
  return navigateTo({ path: '/arama', query: { q: term.value } })
}

const closeOnOutsideClick = (event: MouseEvent) => {
  if (event.target instanceof Node && !root.value?.contains(event.target)) close()
}

onMounted(() => document.addEventListener('click', closeOnOutsideClick))
onUnmounted(() => document.removeEventListener('click', closeOnOutsideClick))
useEscapeKey(() => isOpen.value, close)
watch(() => route.fullPath, close)
</script>

<template>
  <div ref="root" class="search">
    <SearchBar v-model="text" input-id="header-search" @focus="isOpen = true" @search="submit" @clear="result = null" />

    <Transition name="ikea-dropdown">
      <div v-if="isOpen && term.length >= 2" class="search__panel" role="region" aria-label="Arama önerileri">
        <p v-if="failed" class="search__note">Öneriler alınamadı.</p>
        <LoadingSpinner v-else-if="!result" compact label="Aranıyor..." />
        <p v-else-if="result.total === 0" class="search__note">"{{ term }}" için sonuç bulunamadı.</p>
        <template v-else>
          <div v-if="result.categories.length > 0" class="search__cats">
            <NuxtLink v-for="category in result.categories" :key="category.slug" :to="`/kategori/${category.slug}`" class="search__cat">
              {{ category.name }}
            </NuxtLink>
          </div>
          <ProductLine
            v-for="product in result.products"
            :key="product.id"
            :image="product.images[0] ?? ''"
            :title="product.series"
            :meta="product.subtitle"
            :price="product.price"
            :to="`/urun/${product.id}`"
          />
          <button type="button" class="search__all text-link" @click="submit">Tüm sonuçları gör ({{ result.total }})</button>
        </template>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.search {
  position: relative;
}

.search__panel {
  position: absolute;
  inset: calc(100% + 6px) 0 auto;
  z-index: 600;
  max-height: min(70vh, 560px);
  overflow-y: auto;
  padding: 0.75rem 1.25rem 1rem;
  background-color: var(--color-bg);
  box-shadow: var(--shadow-popover);
}

.search__note {
  margin: 0.5rem 0;
}

.search__cats {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  padding-block: 0.5rem;
}

.search__cat {
  padding: 0.5rem 0.9rem;
  border-radius: var(--radius-pill);
  background-color: var(--color-surface);
  font-weight: 700;
}

.search__all {
  min-height: 44px;
}
</style>
