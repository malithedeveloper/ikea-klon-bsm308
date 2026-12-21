<script setup lang="ts">
const STEPS = [
  { label: 'Adres', path: '/odeme/adres' },
  { label: 'Kargo', path: '/odeme/kargo' },
  { label: 'Ödeme', path: '/odeme/kart' }
]
const route = useRoute()
const current = computed(() => {
  const index = STEPS.findIndex((step) => step.path === route.path)
  // Siparis onayinda tum adimlar tamamlanmis gorunur.
  return index === -1 ? STEPS.length : index
})
</script>

<template>
  <div class="checkout">
    <header class="checkout__head">
      <div class="container checkout__bar">
        <NuxtLink to="/" aria-label="IKEA ana sayfa"><AppLogo /></NuxtLink>
        <StepIndicator :steps="STEPS.map((step) => step.label)" :current="current" />
        <NuxtLink to="/sepet" class="text-link">Sepete dön</NuxtLink>
      </div>
    </header>
    <main class="container checkout__main"><slot /></main>
    <footer class="container checkout__foot">
      Ders projesi: ödeme simülasyondur, kart bilgisi hiçbir yere gönderilmez ve kaydedilmez.
    </footer>
  </div>
</template>

<style scoped>
.checkout {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
}

.checkout__head {
  border-bottom: 1px solid var(--color-border);
}

.checkout__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem 2rem;
  padding-block: 1rem;
}

.checkout__main {
  flex: 1;
  padding-block: 2rem 4rem;
}

.checkout__foot {
  padding-block: 1.25rem;
  color: var(--color-ink-muted);
  font-size: 0.8125rem;
}

@media (max-width: 767px) {
  .checkout__bar > :nth-child(2) {
    order: 3;
    width: 100%;
  }
}
</style>
