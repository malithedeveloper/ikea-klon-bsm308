<script setup lang="ts">
import type { ApiQuery } from '~/composables/useApi'
import type { Store } from '~/types'

const route = useRoute()
const city = computed(() => (typeof route.query.city === 'string' ? route.query.city : ''))
const query = computed((): ApiQuery => {
  const params: ApiQuery = {}
  if (city.value) params.city = city.value
  return params
})
const { data, status, error, refresh } = await useApiData<Store[]>('/stores', query)

const cityOptions = CITY_NAMES.map((name) => ({ value: name, label: name }))
const changeCity = (value: string) => navigateTo({ path: '/magazalar', query: value ? { city: value } : {} })

usePageSeo({ title: 'Mağazalar', description: 'Mağaza adresleri, çalışma saatleri ve hizmetler.' })
</script>

<template>
  <div class="container listing-page">
    <Breadcrumb :items="[{ label: 'IKEA', to: '/' }, { label: 'Mağazalar' }]" />
    <header class="listing-page__head">
      <h1 class="page-title">Mağazalar</h1>
      <p class="page-lead">Mağaza bilgileri örnek veridir.</p>
      <FormField v-slot="{ field }" label="İle göre filtrele" class="stores__filter">
        <AppSelect v-bind="field" :model-value="city" :options="cityOptions" placeholder="Tüm iller" @update:model-value="changeCity" />
      </FormField>
    </header>
    <LoadingSpinner v-if="status === 'pending' && !data" />
    <EmptyState v-else-if="error" variant="error" title="Mağazalar yüklenemedi" description="Sunucuya ulaşılamadı." action-label="Tekrar Dene" @action="refresh()" />
    <EmptyState v-else-if="data?.length === 0" title="Bu ilde mağaza yok" description="Başka bir il seçebilir veya eve teslimat kullanabilirsiniz." action-label="Tüm mağazalar" action-to="/magazalar" />
    <div v-else class="card-grid"><StoreCard v-for="store in data" :key="store.id" :store="store" /></div>
  </div>
</template>

<style scoped>
.stores__filter {
  max-width: 320px;
  margin-top: 1.25rem;
}
</style>
