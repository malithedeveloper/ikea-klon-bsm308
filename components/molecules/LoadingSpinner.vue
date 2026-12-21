<script setup lang="ts">
withDefaults(defineProps<{ label?: string; compact?: boolean }>(), {
  label: 'Yükleniyor...',
  compact: false
})
</script>

<template>
  <div class="loading-box" :class="{ 'loading-box--compact': compact }" role="status">
    <AppSpinner />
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
}

.loading-box--compact {
  flex-direction: row;
  padding: 1.25rem 1rem;
}

.loading-label {
  margin: 0;
  font-weight: 700;
  color: var(--color-ink-secondary);
}
</style>
