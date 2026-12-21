<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const notFound = computed(() => props.error.statusCode === 404)
const title = computed(() => (notFound.value ? 'Aradığınız sayfa bulunamadı' : 'Bir şeyler ters gitti'))

useHead({ title })
const goTo = (path: string) => clearError({ redirect: path })
</script>

<template>
  <div class="error-screen">
    <div class="error-screen__card">
      <p class="error-screen__code">{{ error.statusCode || 500 }}</p>
      <h1 class="error-screen__title">{{ title }}</h1>
      <p class="error-screen__desc">
        {{ notFound ? 'Bağlantı değişmiş veya ürün kaldırılmış olabilir.' : 'Beklenmeyen bir hata oluştu. Lütfen biraz sonra tekrar deneyin.' }}
      </p>
      <div class="error-screen__actions">
        <AppButton variant="blue" @click="goTo('/')">Ana Sayfaya Dön</AppButton>
        <AppButton variant="outline" @click="goTo('/urunler')">Ürünleri İncele</AppButton>
      </div>
    </div>
  </div>
</template>

<style scoped>
.error-screen {
  min-height: 100dvh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  background-color: var(--color-surface);
}

.error-screen__card {
  max-width: 480px;
  width: 100%;
  padding: 2.5rem 2rem;
  background-color: var(--color-bg);
  border: 1px solid var(--color-border);
  text-align: center;
}

.error-screen__code {
  margin: 0;
  font-size: 3rem;
  font-weight: 800;
  color: var(--color-ikea-blue);
  line-height: 1;
}

.error-screen__title {
  margin: 0.75rem 0 0.5rem;
  font-size: 1.5rem;
  font-weight: 800;
}

.error-screen__desc {
  margin: 0 0 1.5rem;
  color: var(--color-ink-secondary);
}

.error-screen__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
}
</style>
