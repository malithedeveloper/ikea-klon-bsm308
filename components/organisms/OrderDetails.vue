<script setup lang="ts">
import type { Order } from '~/types'

const props = defineProps<{ order: Order }>()
const shipping = computed(() => SHIPPING_METHODS.find((method) => method.id === props.order.shippingMethod)?.title)
</script>

<template>
  <div class="details">
    <section>
      <ProductLine
        v-for="item in order.items"
        :key="`${item.productId}-${item.selectedColor}`"
        :image="item.image"
        :title="item.name"
        :meta="`${item.selectedColor} · ${item.quantity} adet`"
        :price="item.price * item.quantity"
        :to="`/urun/${item.productId}`"
      />
    </section>
    <aside class="panel form-stack">
      <AddressCard :address="order.address" />
      <p>{{ shipping }}<br>•••• {{ order.cardLastFour }} · {{ order.installments === 1 ? 'Tek çekim' : `${order.installments} taksit` }}</p>
      <SummaryRows :totals="order.totals" />
    </aside>
  </div>
</template>

<style scoped>
.details {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(280px, 1fr);
  align-items: start;
  gap: 2rem;
}

.details p {
  margin: 0;
}

@media (max-width: 991px) {
  .details {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
