<script setup lang="ts">
const links = [
  { label: 'Profilim', to: '/hesabim' },
  { label: 'Siparişlerim', to: '/hesabim/siparisler' },
  { label: 'Adreslerim', to: '/hesabim/adresler' },
  { label: 'Favorilerim', to: '/favoriler' },
  { label: 'Yorumlarım', to: '/hesabim/yorumlar' }
]
</script>

<template>
  <nav class="account-nav" aria-label="Hesap menüsü">
    <NuxtLink v-for="link in links" :key="link.to" :to="link.to" class="account-nav__link" exact-active-class="account-nav__link--active">
      <span>{{ link.label }}</span>
      <AppIcon name="chevron-right" />
    </NuxtLink>
  </nav>
</template>

<style scoped>
.account-nav__link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 52px;
  border-bottom: 1px solid var(--color-border);
}

.account-nav__link:hover,
.account-nav__link--active {
  font-weight: 700;
}
</style>
