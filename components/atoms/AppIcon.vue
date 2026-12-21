<script setup lang="ts">
export type IconName =
  | 'store' | 'user' | 'fav' | 'fav-filled' | 'basket' | 'add-basket' | 'search' | 'filter'
  | 'arrow-right' | 'chevron-right' | 'chevron-left' | 'chevron-down' | 'close' | 'check'
  | 'plus' | 'minus' | 'package' | 'alert'

defineProps<{ name: IconName }>()
</script>

<template>
  <span class="ikea-icon" :class="`ikea-icon--${name}`" aria-hidden="true" />
</template>
