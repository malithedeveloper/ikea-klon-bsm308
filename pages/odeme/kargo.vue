<script setup lang="ts">
definePageMeta({ middleware: 'checkout-address' })
useHead({ title: 'Kargo Seçimi' })

const cart = useCartStore()
const { shippingMethod, address } = useCheckout()
</script>

<template>
  <section class="form-stack">
    <h1 class="page-title">Kargo seçimi</h1>
    <div v-for="method in SHIPPING_METHODS" :key="method.id" class="panel">
      <AppRadio v-model="shippingMethod" name="shipping" :value="method.id">
        <span class="method">
          <strong>{{ method.title }}</strong>
          <span v-if="calculateShippingFee(cart.totals.subtotal, method.id) === 0">Ücretsiz</span>
          <AppPrice v-else :value="calculateShippingFee(cart.totals.subtotal, method.id)" />
        </span>
        {{ method.description }}
      </AppRadio>
    </div>
    <p v-if="address">Teslimat: {{ address.title }}, {{ address.district }} / {{ address.city }} <NuxtLink to="/odeme/adres" class="text-link">Değiştir</NuxtLink></p>
    <AppButton variant="blue" to="/odeme/kart" block>Ödemeye Geç</AppButton>
  </section>
</template>

<style scoped>
.method {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
}
</style>
