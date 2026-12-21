<script setup lang="ts">
withDefaults(defineProps<{ price: number; originalPrice?: number | null; size?: 'md' | 'lg' }>(), {
  originalPrice: null,
  size: 'md'
})
</script>

<template>
  <p class="product-price" :class="`product-price--${size}`">
    <AppPrice :value="price" class="product-price__now" />
    <AppPrice v-if="originalPrice && originalPrice > price" :value="originalPrice" old />
  </p>
</template>

<style scoped>
.product-price {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 0;
}

.product-price__now {
  font-size: 1.25rem;
  font-weight: 700;
  line-height: 1.2;
}

.product-price--lg .product-price__now {
  font-size: 2rem;
}
</style>
