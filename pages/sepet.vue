<script setup lang="ts">
const cart = useCartStore()
const { formatPrice } = useCurrency()
const progress = computed(() => Math.min(100, Math.round((cart.totals.subtotal / FREE_SHIPPING_THRESHOLD) * 100)))

useHead({ title: 'Sepetim' })
</script>

<template>
  <div class="container listing-page">
    <Breadcrumb :items="[{ label: 'IKEA', to: '/' }, { label: 'Sepetim' }]" />
    <header class="section-header listing-page__head">
      <h1 class="page-title">Sepetim ({{ cart.totalItems }} ürün)</h1>
      <AppButton v-if="!cart.isEmpty" variant="outline" @click="cart.clear()">Sepeti Temizle</AppButton>
    </header>

    <EmptyState v-if="cart.isEmpty" title="Alışveriş sepetiniz boş" description="Ürün eklediğinizde burada göreceksiniz." action-label="Ürünleri İncele" action-to="/urunler" />

    <div v-else class="cart">
      <section aria-label="Sepetteki ürünler">
        <CartItem
          v-for="item in cart.items"
          :key="`${item.productId}-${item.selectedColor}`"
          :item="item"
          @update-quantity="cart.updateQuantity(item, $event)"
          @remove="cart.removeItem(item)"
        />
      </section>
      <aside class="panel form-stack cart__summary" aria-label="Sipariş özeti">
        <h2 class="cart__title">Sipariş Özeti</h2>
        <p class="cart__note">
          {{ cart.remainingForFreeShipping > 0
            ? `${formatPrice(cart.remainingForFreeShipping)} daha ekleyin, teslimat ücretsiz olsun.`
            : 'Standart teslimat ücretsiz.' }}
        </p>
        <AppProgress :percent="progress" />
        <SummaryRows :totals="cart.totals" :savings="cart.totalSavings" />
        <AppButton variant="blue" to="/odeme/adres" block>Ödemeye Geç</AppButton>
        <AppButton variant="outline" to="/urunler" block>Alışverişe Devam Et</AppButton>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.cart {
  display: grid;
  grid-template-columns: minmax(0, 1.8fr) minmax(300px, 1fr);
  align-items: start;
  gap: 2.5rem;
}

.cart__summary {
  position: sticky;
  top: 130px;
}

.cart__title,
.cart__note {
  margin: 0;
}

@media (max-width: 991px) {
  .cart {
    grid-template-columns: minmax(0, 1fr);
  }

  .cart__summary {
    position: static;
  }
}
</style>
