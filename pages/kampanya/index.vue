<script setup lang="ts">
const catalog = useCatalogStore()
usePageSeo({ title: 'Kampanyalar', description: 'Güncel kampanyalar ve indirimli ürünler.' })
</script>

<template>
  <div class="container listing-page">
    <Breadcrumb :items="[{ label: 'IKEA', to: '/' }, { label: 'Kampanyalar' }]" />
    <header class="listing-page__head"><h1 class="page-title">Kampanyalar</h1></header>
    <EmptyState v-if="catalog.failed" variant="error" title="Kampanyalar yüklenemedi" description="Katalog sunucusuna ulaşılamadı." action-label="Tekrar Dene" @action="catalog.load()" />
    <div v-else class="card-grid">
      <ImageCard v-for="campaign in catalog.campaigns" :key="campaign.slug" :to="`/kampanya/${campaign.slug}`" :image="campaign.image" :title="campaign.title" :text="campaign.summary" :badge="campaign.badge" />
    </div>
  </div>
</template>
