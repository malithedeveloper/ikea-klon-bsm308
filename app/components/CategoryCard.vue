<script setup lang="ts">
import type { Category } from '../../shared/types'

interface Props {
  category: Category
}

defineProps<Props>()
</script>

<template>
  <NuxtLink :to="`/kategori/${category.slug}`" class="category-card">
    <div class="category-card__media">
      <img
        :src="category.image"
        :alt="category.name"
        class="category-card__img"
        loading="lazy"
        width="360"
        height="460"
      >
    </div>

    <div class="category-card__footer">
      <span class="category-card__name">{{ category.name }}</span>
      <span class="category-card__arrow" aria-hidden="true">
        <span class="ikea-icon ikea-icon--arrow-right" />
      </span>
    </div>
  </NuxtLink>
</template>

<style scoped>
.category-card {
  display: flex;
  flex-direction: column;
  min-width: 0;
  color: var(--color-ink);
}

.category-card__media {
  aspect-ratio: 3 / 4;
  overflow: hidden;
  background-color: var(--color-surface);
  border-radius: var(--radius-none);
}

.category-card__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-med);
}

.category-card:hover .category-card__img {
  transform: scale(1.03);
}

.category-card__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding-top: 0.7rem;
  min-height: 44px;
}

.category-card__name {
  font-size: 0.9375rem;
  font-weight: 700;
  line-height: 1.3;
}

.category-card:hover .category-card__name {
  text-decoration: underline;
  text-underline-offset: 2px;
}

.category-card__arrow {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  color: var(--color-ink);
  transition: transform var(--transition-fast);
}

.category-card:hover .category-card__arrow {
  transform: translateX(3px);
}
</style>
