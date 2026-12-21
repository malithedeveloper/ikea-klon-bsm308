<script setup lang="ts">
import type { Order } from '~/types'

defineProps<{ order: Order }>()
</script>

<template>
  <NuxtLink :to="`/hesabim/siparisler/${order.id}`" class="order">
    <div class="order__head">
      <strong>{{ order.code }}</strong>
      <AppTag>{{ ORDER_STATUS_LABELS[order.status] }}</AppTag>
    </div>
    <p class="order__meta">{{ formatDate(order.createdAt) }} · {{ order.totals.itemCount }} ürün</p>
    <div class="order__foot">
      <div class="order__thumbs">
        <img v-for="item in order.items.slice(0, 4)" :key="`${item.productId}-${item.selectedColor}`" :src="item.image" :alt="item.name" width="48" height="48">
      </div>
      <AppPrice :value="order.totals.grandTotal" class="order__total" />
    </div>
  </NuxtLink>
</template>

<style scoped>
.order {
  display: block;
  padding: 1.25rem;
  border: 1px solid var(--color-border);
}

.order:hover {
  border-color: var(--color-ink);
}

.order__head,
.order__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.order__meta {
  margin: 0.25rem 0 0.85rem;
  color: var(--color-ink-secondary);
}

.order__thumbs {
  display: flex;
  gap: 0.35rem;
}

.order__thumbs img {
  width: 48px;
  height: 48px;
  object-fit: cover;
}

.order__total {
  font-size: 1.125rem;
  font-weight: 700;
}
</style>
