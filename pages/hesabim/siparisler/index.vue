<script setup lang="ts">
useHead({ title: 'Siparişlerim' })
const orders = useOrders()
const { data, status, error, refresh } = await useAsyncData('my-orders', () => orders.list())
</script>

<template>
  <section class="form-stack">
    <h1 class="page-title">Siparişlerim</h1>
    <LoadingSpinner v-if="status === 'pending'" label="Siparişler yükleniyor..." />
    <EmptyState v-else-if="error" variant="error" title="Siparişler yüklenemedi" description="Firebase bağlantısını kontrol edip tekrar deneyin." action-label="Tekrar Dene" @action="refresh()" />
    <EmptyState v-else-if="!data?.length" title="Henüz siparişiniz yok" description="Verdiğiniz siparişler burada görünür." action-label="Alışverişe Başla" action-to="/urunler" />
    <OrderCard v-for="order in data" v-else :key="order.id" :order="order" />
  </section>
</template>
