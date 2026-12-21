<script setup lang="ts">
import type { NuxtError } from '#app'

interface Props {
  error: NuxtError
}

defineProps<Props>()

const handleGoHome = () => clearError({ redirect: '/' })
</script>

<template>
  <div class="error-screen">
    <div class="error-screen__card">
      <p class="error-screen__code">{{ error.statusCode || 404 }}</p>
      <h1 class="error-screen__title">Aradığınız sayfa bulunamadı</h1>
      <p class="error-screen__desc">
        {{ error.statusMessage || 'Bağlantı değişmiş veya kaldırılmış olabilir. Ana sayfaya dönerek ürünleri inceleyebilirsiniz.' }}
      </p>
      <button type="button" class="btn-ikea-blue" @click="handleGoHome">
        Ana Sayfaya Dön
      </button>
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
</style>
