<script setup lang="ts">
import { NuxtLink } from '#components'

interface Props {
  variant?: 'blue' | 'dark' | 'outline' | 'ghost'
  type?: 'button' | 'submit'
  to?: string
  loading?: boolean
  disabled?: boolean
  block?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'dark',
  type: 'button',
  to: '',
  loading: false,
  disabled: false,
  block: false
})

const classes = computed(() => [`btn-ikea-${props.variant}`, { 'btn-block': props.block }])
</script>

<template>
  <NuxtLink v-if="to" :to="to" :class="classes">
    <slot />
  </NuxtLink>
  <button v-else :type="type" :class="classes" :disabled="disabled || loading" :aria-busy="loading">
    <span v-if="loading" class="ikea-btn-loader" aria-hidden="true" />
    <slot />
  </button>
</template>

<style scoped>
.btn-block {
  width: 100%;
}
</style>
