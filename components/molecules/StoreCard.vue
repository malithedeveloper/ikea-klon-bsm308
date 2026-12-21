<script setup lang="ts">
import type { Store } from '~/types'

defineProps<{ store: Store }>()
</script>

<template>
  <NuxtLink :to="`/magazalar/${store.slug}`" class="store">
    <AppIcon name="store" class="store__icon" />
    <div>
      <h2 class="store__name">{{ store.name }}</h2>
      <p>{{ store.district }} / {{ store.city }}</p>
      <p>{{ store.hours }}</p>
    </div>
    <AppIcon name="chevron-right" class="store__arrow" />
  </NuxtLink>
</template>

<style scoped>
.store {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.25rem;
  border: 1px solid var(--color-border);
}

.store:hover {
  border-color: var(--color-ink);
}

.store__icon {
  font-size: 1.75rem;
}

.store__name {
  margin: 0;
  font-size: 1.0625rem;
}

.store p {
  margin: 0;
  color: var(--color-ink-secondary);
}

.store__arrow {
  margin-left: auto;
}
</style>
