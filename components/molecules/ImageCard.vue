<script setup lang="ts">
withDefaults(defineProps<{ to: string; image: string; title: string; text: string; badge?: string }>(), { badge: '' })
</script>

<template>
  <NuxtLink :to="to" class="image-card">
    <img :src="image" alt="" class="image-card__img" width="400" height="300" loading="lazy">
    <AppTag v-if="badge" tone="discount" class="image-card__badge">{{ badge }}</AppTag>
    <h2 class="image-card__title">{{ title }}</h2>
    <p class="image-card__text">{{ text }}</p>
  </NuxtLink>
</template>

<style scoped>
.image-card {
  position: relative;
  display: block;
}

.image-card__img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  background-color: var(--color-surface);
}

.image-card__badge {
  position: absolute;
  top: 0.75rem;
  left: 0.75rem;
}

.image-card__title {
  margin: 0.85rem 0 0.25rem;
  font-size: 1.125rem;
}

.image-card:hover .image-card__title {
  text-decoration: underline;
}

.image-card__text {
  margin: 0;
  color: var(--color-ink-secondary);
}
</style>
