<script setup lang="ts">
const catalog = useCatalogStore()
const session = useSession()

await callOnce('catalog', () => catalog.load())

onMounted(async () => {
  await session.start()
  // API build veya SSR sirasinda kapaliysa menuler bos kalir; tarayicida bir kez daha denenir.
  await catalog.load()
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage :transition="{ name: 'page', mode: 'out-in' }" />
  </NuxtLayout>
  <NuxtLoadingIndicator color="#0058a3" />
  <AppOverlays />
</template>
