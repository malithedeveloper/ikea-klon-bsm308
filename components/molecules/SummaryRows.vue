<script setup lang="ts">
import type { OrderTotals } from '~/types'

withDefaults(defineProps<{ totals: OrderTotals; savings?: number }>(), { savings: 0 })
</script>

<template>
  <dl class="rows">
    <div class="rows__row">
      <dt>Ürünler ({{ totals.itemCount }} adet)</dt>
      <dd><AppPrice :value="totals.subtotal" /></dd>
    </div>
    <div v-if="savings > 0" class="rows__row rows__row--saving">
      <dt>İndirim kazancınız (fiyata dahil)</dt>
      <dd><AppPrice :value="savings" /></dd>
    </div>
    <div class="rows__row">
      <dt>Teslimat</dt>
      <dd>
        <template v-if="totals.shippingFee === 0">Ücretsiz</template>
        <AppPrice v-else :value="totals.shippingFee" />
      </dd>
    </div>
    <div class="rows__row rows__row--total">
      <dt>Toplam</dt>
      <dd><AppPrice :value="totals.grandTotal" /></dd>
    </div>
  </dl>
</template>

<style scoped>
.rows {
  display: grid;
  gap: 0.6rem;
  margin: 0;
}

.rows__row {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
}

.rows__row dd {
  margin: 0;
}

.rows__row--saving {
  color: var(--color-ikea-red);
}

.rows__row--total {
  padding-top: 0.75rem;
  border-top: 2px solid var(--color-ink);
  font-size: 1.125rem;
  font-weight: 700;
}
</style>
