<script setup lang="ts">
const cart = useCartStore()
const { totals } = useCheckout()
</script>

<template>
  <aside class="panel" aria-label="Sipariş özeti">
    <h2 class="summary__title">Sipariş Özeti</h2>
    <ProductLine
      v-for="item in cart.items"
      :key="`${item.productId}-${item.selectedColor}`"
      :image="item.image"
      :title="item.series"
      :meta="`${item.selectedColor} · ${item.quantity} adet`"
      :price="item.price * item.quantity"
      :to="`/urun/${item.productId}`"
    />
    <SummaryRows :totals="totals" class="summary__rows" />
    <slot />
  </aside>
</template>

<style scoped>
.summary__title {
  margin: 0;
  font-size: 1.125rem;
}

.summary__rows {
  margin-top: 1rem;
}
</style>
