<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })
usePageSeo({ title: 'Üye Ol', description: 'Ücretsiz üye olun; sepetiniz ve siparişleriniz her cihazda sizinle olsun.' })

const route = useRoute()
const enter = () => navigateTo(safeRedirect(route.query.redirect, '/hesabim'))
</script>

<template>
  <div class="form-stack">
    <h1 class="page-title">Üye Ol</h1>
    <RegisterForm @success="enter" />
    <p>Zaten üye misiniz? <NuxtLink :to="{ path: '/giris', query: route.query }" class="text-link">Giriş yapın</NuxtLink></p>
  </div>
</template>
