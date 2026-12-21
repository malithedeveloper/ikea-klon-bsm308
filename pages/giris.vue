<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })
usePageSeo({ title: 'Üye Girişi', description: 'IKEA Aile hesabınıza giriş yapın.' })

const route = useRoute()
const enter = () => navigateTo(safeRedirect(route.query.redirect, '/hesabim'))
</script>

<template>
  <div class="form-stack">
    <h1 class="page-title">Üye Girişi</h1>
    <LoginForm @success="enter" />
    <p>Hesabınız yok mu? <NuxtLink :to="{ path: '/kayit', query: route.query }" class="text-link">Üye olun</NuxtLink></p>
  </div>
</template>
