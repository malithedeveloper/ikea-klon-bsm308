<script setup lang="ts">
import type { ProductList } from '~/types'

const favorites = useFavoritesStore()
const query = computed(() => ({ ids: favorites.ids.join(','), pageSize: 100 }))
const { data, status, error, refresh } = await useApiData<ProductList>('/products', query)

// Kalbe basilan urun, API yaniti beklenmeden listeden duser. Siralama eklenme sirasidir.
const products = computed(() =>
  favorites.ids.flatMap((id) => data.value?.items.find((item) => item.id === id) ?? [])
)

useHead({ title: 'Favorilerim' })
</script>

<template>
  <div class="container listing-page">
    <Breadcrumb :items="[{ label: 'IKEA', to: '/' }, { label: 'Favorilerim' }]" />
    <header class="section-header listing-page__head">
      <h1 class="page-title">Favorilerim ({{ favorites.count }})</h1>
      <AppButton v-if="favorites.count > 0" variant="outline" @click="favorites.clear()">Listeyi Temizle</AppButton>
    </header>
    <EmptyState v-if="favorites.count === 0" title="Favori listeniz boş" description="Ürünlerdeki kalp düğmesiyle beğendiklerinizi burada toplayın." action-label="Ürünleri İncele" action-to="/urunler" />
    <ProductGrid v-else :products="products" :loading="status === 'pending' && products.length === 0" :error-message="error ? 'Favoriler alınamadı.' : ''" @retry="refresh()" />
  </div>
</template>
