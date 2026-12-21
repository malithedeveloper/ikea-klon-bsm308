<script setup lang="ts">
withDefaults(defineProps<{ tone?: 'new' | 'discount' | 'out' | 'info' }>(), { tone: 'info' })
</script>

<template>
  <span class="status-tag" :class="`status-tag--${tone}`"><slot /></span>
</template>
