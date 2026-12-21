<script setup lang="ts">
import type { Category, ProductFilterState, ProductList } from '~/types'

interface Props {
  list: ProductList | null
  loading: boolean
  failed: boolean
  filters: ProductFilterState
  activeFilterCount: number
  categories?: Category[]
}

const props = withDefaults(defineProps<Props>(), { categories: () => [] })
const emit = defineEmits<{
  update: [patch: Partial<ProductFilterState>]
  reset: []
  retry: []
}>()

const root = ref<HTMLElement | null>(null)

const changePage = (page: number) => {
  emit('update', { page })
  root.value?.scrollIntoView({ block: 'start' })
}

const isFirstLoad = computed(() => props.loading && !props.list)
</script>

<template>
  <div ref="root" class="listing" :aria-busy="loading">
    <ProductFilters
      :filters="filters"
      :available-colors="list?.availableColors ?? []"
      :categories="categories"
      :show-category-filter="categories.length > 0"
      :price-bounds="list?.priceRange"
      :total-results="list?.pagination.totalItems ?? 0"
      :active-filter-count="activeFilterCount"
      @update="emit('update', $event)"
      @reset="emit('reset')"
    />
    <CompareTray />
    <ProductGrid
      :products="list?.items ?? []"
      :loading="isFirstLoad"
      :error-message="failed ? 'Ürünler alınırken bir hata oluştu. API sunucusunun açık olduğundan emin olun.' : ''"
      :class="{ 'listing__grid--stale': loading && !isFirstLoad }"
      @retry="emit('retry')"
      @empty-action="emit('reset')"
    />
    <PaginationNav
      v-if="list && !failed"
      :page="list.pagination.page"
      :total-pages="list.pagination.totalPages"
      @change="changePage"
    />
  </div>
</template>

<style scoped>
.listing {
  scroll-margin-top: 150px;
}

.listing__grid--stale {
  opacity: 0.55;
  transition: opacity 150ms ease;
}
</style>
