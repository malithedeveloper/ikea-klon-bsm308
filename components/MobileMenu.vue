<script setup lang="ts">
import type { Category } from '~/types'

interface Props {
  open: boolean
  categories: Category[]
}

defineProps<Props>()

const emit = defineEmits<{
  close: []
}>()

const uiStore = useUiStore()
</script>

<template>
  <CategoryMenu
    :open="open"
    :categories="categories"
    :active-tab="uiStore.navDrawerTab"
    @close="emit('close')"
    @change-tab="uiStore.navDrawerTab = $event"
  />
</template>
