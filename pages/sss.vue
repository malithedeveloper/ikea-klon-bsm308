<script setup lang="ts">
import type { Faq } from '~/types'

definePageMeta({ layout: 'info' })
usePageSeo({ title: 'Sıkça Sorulan Sorular', description: 'Sipariş, teslimat, iade ve üyelik hakkında sık sorulan sorular.' })

const { data, error, refresh } = await useApiData<Faq[]>('/faqs')
const topics = computed(() => [...new Set((data.value ?? []).map((faq) => faq.topic))])
</script>

<template>
  <div>
    <h1 class="page-title">Sıkça Sorulan Sorular</h1>
    <EmptyState v-if="error" variant="error" title="Sorular yüklenemedi" description="Sunucuya ulaşılamadı." action-label="Tekrar Dene" @action="refresh()" />
    <section v-for="topic in topics" :key="topic">
      <h2>{{ topic }}</h2>
      <AccordionItem v-for="faq in data?.filter((entry) => entry.topic === topic)" :key="faq.id" :title="faq.question">{{ faq.answer }}</AccordionItem>
    </section>
  </div>
</template>
