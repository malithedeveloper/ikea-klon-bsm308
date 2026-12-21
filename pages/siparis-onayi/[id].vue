<script setup lang="ts">
definePageMeta({ layout: 'checkout', middleware: 'auth' })
useHead({ title: 'Sipariş Onayı' })

const id = String(useRoute().params.id)
const orders = useOrders()
const { data: order, status } = await useAsyncData(`order:${id}`, () => orders.get(id))
</script>

<template>
  <LoadingSpinner v-if="status === 'pending'" label="Sipariş yükleniyor..." />
  <EmptyState v-else-if="!order" variant="error" title="Sipariş bulunamadı" description="Sipariş size ait olmayabilir veya bağlantı hatalı." action-label="Siparişlerim" action-to="/hesabim/siparisler" />
  <div v-else class="form-stack">
    <h1 class="page-title">Siparişiniz alındı!</h1>
    <p>Teşekkürler {{ order.address.fullName }}. Sipariş numaranız <strong>{{ order.code }}</strong>.</p>
    <OrderDetails :order="order" />
    <div class="confirm__actions">
      <AppButton variant="blue" to="/hesabim/siparisler">Siparişlerim</AppButton>
      <AppButton variant="outline" to="/urunler">Alışverişe Devam Et</AppButton>
    </div>
  </div>
</template>

<style scoped>
.confirm__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}
</style>
