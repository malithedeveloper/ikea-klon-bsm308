<script setup lang="ts">
withDefaults(defineProps<{ height?: string; width?: string; ratio?: string }>(), {
  height: '1rem',
  width: '100%',
  ratio: ''
})
</script>

<template>
  <span
    class="skeleton"
    aria-hidden="true"
    :style="ratio ? { width, aspectRatio: ratio } : { width, height }"
  />
</template>

<style scoped>
.skeleton {
  display: block;
  background-color: var(--color-surface);
  animation: pulse 1.4s ease-in-out infinite;
}

@keyframes pulse {
  50% {
    background-color: var(--color-surface-hover);
  }
}
</style>
