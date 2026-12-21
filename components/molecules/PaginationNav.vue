<script setup lang="ts">
const props = defineProps<{ page: number; totalPages: number }>()
const emit = defineEmits<{ change: [page: number] }>()

// Ilk, son ve gecerli sayfanin komsulari gorunur; aradaki bosluklar 0 ile isaretlenir.
const pages = computed(() => {
  const visible = Array.from({ length: props.totalPages }, (_, index) => index + 1).filter(
    (page) => page === 1 || page === props.totalPages || Math.abs(page - props.page) <= 1
  )
  return visible.flatMap((page, index) => (index > 0 && page - (visible[index - 1] ?? 0) > 1 ? [0, page] : [page]))
})
</script>

<template>
  <nav v-if="totalPages > 1" class="pagination" aria-label="Sayfalar">
    <button type="button" class="pagination__btn" :disabled="page <= 1" aria-label="Önceki sayfa" @click="emit('change', page - 1)">
      <AppIcon name="chevron-left" />
    </button>
    <template v-for="(entry, index) in pages" :key="index">
      <span v-if="entry === 0" aria-hidden="true">…</span>
      <button
        v-else
        type="button"
        class="pagination__btn"
        :class="{ 'pagination__btn--active': entry === page }"
        :aria-current="entry === page ? 'page' : undefined"
        :aria-label="`Sayfa ${entry}`"
        @click="emit('change', entry)"
      >
        {{ entry }}
      </button>
    </template>
    <button type="button" class="pagination__btn" :disabled="page >= totalPages" aria-label="Sonraki sayfa" @click="emit('change', page + 1)">
      <AppIcon name="chevron-right" />
    </button>
  </nav>
</template>

<style scoped>
.pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.25rem;
  margin-top: 2.5rem;
}

.pagination__btn {
  min-width: 44px;
  height: 44px;
  border: 0;
  border-radius: var(--radius-full);
  background: none;
  font-weight: 700;
}

.pagination__btn:hover:not(:disabled) {
  background-color: var(--color-surface);
}

.pagination__btn:disabled {
  color: #929292;
  cursor: not-allowed;
}

.pagination__btn--active,
.pagination__btn--active:hover:not(:disabled) {
  background-color: var(--color-ink);
  color: var(--color-white);
}
</style>
