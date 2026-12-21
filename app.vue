<script setup lang="ts">
import { onMounted } from 'vue'

const cartStore = useCartStore()
const favoritesStore = useFavoritesStore()
const uiStore = useUiStore()
const authStore = useAuthStore()

onMounted(() => {
  cartStore.hydrate()
  favoritesStore.hydrate()
  uiStore.hydrate()
  authStore.hydrate()
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
