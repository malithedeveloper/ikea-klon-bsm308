<script setup lang="ts">
import type { Review } from '~/types'

withDefaults(defineProps<{ review: Review; showProduct?: boolean }>(), { showProduct: false })
</script>

<template>
  <article class="review">
    <div class="review__head">
      <AppRating :value="review.rating" />
      <NuxtLink v-if="showProduct" :to="`/urun/${review.productId}`" class="text-link">{{ review.productName }}</NuxtLink>
      <strong v-else>{{ review.authorName }}</strong>
      <time :datetime="review.createdAt">{{ formatDate(review.createdAt) }}</time>
    </div>
    <p class="review__text">{{ review.comment }}</p>
    <slot name="actions" />
  </article>
</template>

<style scoped>
.review {
  padding-block: 1.25rem;
  border-bottom: 1px solid var(--color-border);
}

.review__head {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.35rem 0.85rem;
}

.review__head time {
  color: var(--color-ink-muted);
  font-size: 0.8125rem;
}

.review__text {
  max-width: 70ch;
  margin: 0.6rem 0;
  overflow-wrap: anywhere;
  white-space: pre-line;
}
</style>
