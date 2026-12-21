<script setup lang="ts">
import type { CampaignProductList } from '~/types'

const slug = String(useRoute().params.slug)
const { filters, apiQueryParams, activeFilterCount, updateFilters, resetFilters } = useProductFilters()
const { data, status, error, refresh } = await useApiData<CampaignProductList>(`/campaigns/${slug}`, apiQueryParams)
throwIfNotFound(error.value, 'Kampanya bulunamadı')

const campaign = computed(() => data.value?.campaign)
usePageSeo(() => ({
  title: campaign.value?.title ?? 'Kampanya',
  description: campaign.value?.summary ?? '',
  image: campaign.value?.image
}))
</script>

<template>
  <div class="container listing-page">
    <Breadcrumb :items="[{ label: 'IKEA', to: '/' }, { label: 'Kampanyalar', to: '/kampanya' }, { label: campaign?.title ?? 'Kampanya' }]" />
    <header v-if="campaign" class="campaign">
      <img :src="campaign.image" alt="" class="campaign__img" width="600" height="400">
      <div>
        <AppTag tone="discount">{{ campaign.badge }}</AppTag>
        <h1 class="page-title">{{ campaign.title }}</h1>
        <p class="page-lead">{{ campaign.description }}</p>
        <p>Son gün: {{ formatDate(campaign.endsAt) }}</p>
      </div>
    </header>
    <ProductListing
      :list="data"
      :loading="status === 'pending'"
      :failed="Boolean(error)"
      :filters="filters"
      :active-filter-count="activeFilterCount"
      @update="updateFilters"
      @reset="resetFilters"
      @retry="refresh()"
    />
  </div>
</template>

<style scoped>
.campaign {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr);
  align-items: center;
  gap: 2rem;
  margin-block: 1rem 2rem;
}

.campaign__img {
  width: 100%;
  aspect-ratio: 3 / 2;
  object-fit: cover;
}

.campaign .page-title {
  margin-top: 0.75rem;
}

@media (max-width: 767px) {
  .campaign {
    grid-template-columns: minmax(0, 1fr);
    gap: 1rem;
  }
}
</style>
