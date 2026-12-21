<script setup lang="ts">
interface Props {
  label?: string
  compact?: boolean
}

withDefaults(defineProps<Props>(), {
  label: 'Ürünler yükleniyor...',
  compact: false
})
</script>

<template>
  <div
    class="loading-box"
    :class="{ 'loading-box--compact': compact }"
    role="status"
    aria-live="polite"
  >
    <span class="loading-spinner" aria-hidden="true" />
    <p class="loading-label">{{ label }}</p>
  </div>
</template>

<style scoped>
.loading-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.875rem;
  padding: 3.5rem 1.5rem;
  text-align: center;
}

.loading-box--compact {
  flex-direction: row;
  padding: 1.25rem 1rem;
}

.loading-spinner {
  width: 2rem;
  height: 2rem;
  border: 3px solid var(--color-border);
  border-top-color: var(--color-ikea-blue);
  border-radius: var(--radius-full);
  animation: ikea-spin 700ms linear infinite;
}

.loading-box--compact .loading-spinner {
  width: 1.25rem;
  height: 1.25rem;
  border-width: 2px;
}

.loading-label {
  margin: 0;
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--color-ink-secondary);
}

@keyframes ikea-spin {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .loading-spinner {
    animation: none;
    border-color: var(--color-ikea-blue);
  }
}
</style>
