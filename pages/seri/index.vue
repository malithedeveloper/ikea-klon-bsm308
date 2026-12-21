<script setup lang="ts">
const catalog = useCatalogStore()
usePageSeo({ title: 'Seriler', description: 'BILLY, BESTÅ, KALLAX, MALM ve diğer ürün serileri.' })
</script>

<template>
  <div class="container listing-page">
    <Breadcrumb :items="[{ label: 'IKEA', to: '/' }, { label: 'Seriler' }]" />
    <header class="listing-page__head"><h1 class="page-title">Seriler</h1></header>
    <EmptyState v-if="catalog.failed" variant="error" title="Seriler yüklenemedi" description="Katalog sunucusuna ulaşılamadı." action-label="Tekrar Dene" @action="catalog.load()" />
    <div v-else class="card-grid">
      <ImageCard v-for="brand in catalog.brands" :key="brand.slug" :to="`/seri/${brand.slug}`" :image="brand.image" :title="`${brand.name} (${brand.productCount})`" :text="brand.description" />
    </div>
  </div>
</template>
