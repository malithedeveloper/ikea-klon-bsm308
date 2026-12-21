<script setup lang="ts">
import type { Store } from '~/types'

const slug = String(useRoute().params.slug)
const { data: store, error, refresh } = await useApiData<Store>(`/stores/${slug}`)
throwIfNotFound(error.value, 'Mağaza bulunamadı')

usePageSeo(() => ({ title: store.value?.name ?? 'Mağaza', description: store.value?.description ?? '' }))
</script>

<template>
  <div class="container listing-page">
    <Breadcrumb :items="[{ label: 'IKEA', to: '/' }, { label: 'Mağazalar', to: '/magazalar' }, { label: store?.name ?? 'Mağaza' }]" />
    <EmptyState v-if="!store" variant="error" title="Mağaza yüklenemedi" description="Sunucuya ulaşılamadı." action-label="Tekrar Dene" @action="refresh()" />
    <template v-else>
      <header class="listing-page__head">
        <h1 class="page-title">{{ store.name }}</h1>
        <p class="page-lead">{{ store.description }}</p>
      </header>
      <dl class="store-info">
        <div><dt>Konum</dt><dd>{{ store.district }} / {{ store.city }}</dd></div>
        <div><dt>Çalışma saatleri</dt><dd>{{ store.hours }}</dd></div>
        <div><dt>Hizmetler</dt><dd>{{ store.services.join(', ') }}</dd></div>
      </dl>
    </template>
  </div>
</template>

<style scoped>
.store-info {
  display: grid;
  gap: 1rem;
  max-width: 560px;
}

.store-info > div {
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--color-border);
}

.store-info dt {
  font-weight: 700;
}

.store-info dd {
  margin: 0;
}
</style>
