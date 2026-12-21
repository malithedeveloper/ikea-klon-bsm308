<script setup lang="ts">
withDefaults(defineProps<{ white?: boolean }>(), { white: false })
</script>

<template>
  <img :src="white ? '/ikea-assets/img/logowhite.svg' : '/ikea-assets/img/logo.svg'" alt="IKEA" width="90" height="36">
</template>
