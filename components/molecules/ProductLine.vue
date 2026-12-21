<script setup lang="ts">
defineProps<{ image: string; title: string; meta: string; price: number; to: string }>()
</script>

<template>
  <div class="line">
    <img :src="image" alt="" width="64" height="64" class="line__img" loading="lazy">
    <div class="line__text">
      <NuxtLink :to="to" class="line__title">{{ title }}</NuxtLink>
      <span class="line__meta">{{ meta }}</span>
      <slot />
    </div>
    <AppPrice :value="price" class="line__price" />
  </div>
</template>

<style scoped>
.line {
  display: flex;
  gap: 0.85rem;
  padding-block: 0.85rem;
  border-bottom: 1px solid var(--color-border);
}

.line__img {
  width: 64px;
  height: 64px;
  object-fit: cover;
  background-color: var(--color-surface);
}

.line__text {
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: flex-start;
  min-width: 0;
}

.line__title,
.line__price {
  font-weight: 700;
}

.line__title:hover {
  text-decoration: underline;
}

.line__meta {
  font-size: 0.8125rem;
  color: var(--color-ink-secondary);
}
</style>
