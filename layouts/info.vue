<script setup lang="ts">
const links = [
  { label: 'Hakkımızda', to: '/hakkimizda' },
  { label: 'SSS / Yardım', to: '/sss' },
  { label: 'İletişim', to: '/iletisim' },
  { label: 'İade ve Değişim', to: '/iade-kosullari' },
  { label: 'Gizlilik Politikası', to: '/gizlilik-politikasi' },
  { label: 'Kullanım Koşulları', to: '/kullanim-kosullari' }
]
</script>

<template>
  <NuxtLayout name="default">
    <div class="container info">
      <nav class="info__nav" aria-label="Bilgilendirme sayfaları">
        <NuxtLink v-for="link in links" :key="link.to" :to="link.to" class="info__link" exact-active-class="info__link--active">
          {{ link.label }}
        </NuxtLink>
      </nav>
      <article class="info__content"><slot /></article>
    </div>
  </NuxtLayout>
</template>

<style scoped>
.info {
  display: grid;
  grid-template-columns: 220px minmax(0, 72ch);
  gap: 3rem;
  padding-block: 2.5rem 4rem;
}

.info__link {
  display: block;
  padding: 0.7rem 0 0.7rem 0.9rem;
  border-left: 2px solid var(--color-border);
}

.info__link:hover {
  text-decoration: underline;
}

.info__link--active {
  border-left-color: var(--color-ink);
  font-weight: 700;
}

.info__content {
  font-size: 1rem;
  line-height: 1.7;
}

.info__content :deep(h2) {
  margin: 2rem 0 0.5rem;
  font-size: 1.25rem;
}

@media (max-width: 860px) {
  .info {
    grid-template-columns: minmax(0, 1fr);
    gap: 1.5rem;
  }

  .info__nav {
    display: flex;
    overflow-x: auto;
  }

  .info__link {
    padding: 0.7rem 0.9rem;
    border-left: 0;
    border-bottom: 2px solid var(--color-border);
    white-space: nowrap;
  }

  .info__link--active {
    border-bottom-color: var(--color-ink);
  }
}
</style>
