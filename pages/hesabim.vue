<script setup lang="ts">
// Ust rota: tum /hesabim alt sayfalarina ayni layout'u ve giris sartini uygular.
definePageMeta({ layout: 'account', middleware: 'auth' })
</script>

<template>
  <div><NuxtPage /></div>
</template>
