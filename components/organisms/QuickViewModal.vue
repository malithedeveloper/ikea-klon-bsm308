<script setup lang="ts">
import type { Product } from '~/types'

defineProps<{ open: boolean; product: Product | null }>()
const emit = defineEmits<{ close: [] }>()
</script>

<template>
  <BaseDialog :open="open" title="Hızlı ürün önizleme" placement="center" @close="emit('close')">
    <div v-if="product" class="quick">
      <img :src="product.images[0]" :alt="product.name" class="quick__img" width="360" height="360">
      <div>
        <ProductBuyBox :product="product" heading-tag="h2" @added="emit('close')" />
        <NuxtLink :to="`/urun/${product.id}`" class="text-link quick__link">Tüm ürün bilgilerini gör</NuxtLink>
      </div>
    </div>
  </BaseDialog>
</template>

<style scoped>
.quick {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
  gap: 1.5rem;
}

.quick__img {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
}

.quick__link {
  display: inline-block;
  margin-top: 1rem;
}

@media (max-width: 640px) {
  .quick {
    grid-template-columns: minmax(0, 1fr);
  }

  .quick__img {
    max-height: 240px;
  }
}
</style>
