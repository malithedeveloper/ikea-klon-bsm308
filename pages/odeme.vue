<script setup lang="ts">
definePageMeta({
  layout: 'checkout',
  middleware: ['auth', 'cart-not-empty']
})
</script>

<template>
  <div class="checkout-grid">
    <NuxtPage />
    <CheckoutSummary />
  </div>
</template>

<style scoped>
.checkout-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.6fr) minmax(300px, 1fr);
  align-items: start;
  gap: 2.5rem;
}

@media (max-width: 991px) {
  .checkout-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
