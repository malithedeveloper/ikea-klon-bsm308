<script setup lang="ts">
withDefaults(defineProps<{ hex: string; size?: number }>(), { size: 20 })
</script>

<template>
  <span class="swatch" :style="{ backgroundColor: hex, width: `${size}px`, height: `${size}px` }" />
</template>

<style scoped>
.swatch {
  display: inline-block;
  flex-shrink: 0;
  border: 1px solid rgba(17, 17, 17, 0.2);
  border-radius: var(--radius-full);
}
</style>
