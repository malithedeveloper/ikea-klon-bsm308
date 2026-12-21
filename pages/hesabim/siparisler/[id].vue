<script setup lang="ts">
const id = String(useRoute().params.id)
const orders = useOrders()
const { data: order, status } = await useAsyncData(`order:${id}`, () => orders.get(id))
useHead({ title: () => order.value?.code ?? 'Sipariş Detayı' })
</script>

<template>
  <section class="form-stack">
    <NuxtLink to="/hesabim/siparisler" class="text-link">Tüm siparişlerim</NuxtLink>
    <LoadingSpinner v-if="status === 'pending'" label="Sipariş yükleniyor..." />
    <EmptyState v-else-if="!order" variant="error" title="Sipariş bulunamadı" description="Sipariş size ait olmayabilir veya bağlantı hatalı." />
    <template v-else>
      <h1 class="page-title">{{ order.code }}</h1>
      <p>{{ formatDate(order.createdAt) }} · <AppTag>{{ ORDER_STATUS_LABELS[order.status] }}</AppTag></p>
      <OrderDetails :order="order" />
    </template>
  </section>
</template>
