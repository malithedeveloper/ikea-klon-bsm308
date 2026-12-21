<script setup lang="ts">
defineProps<{ percent: number }>()
</script>

<template>
  <span class="progress" aria-hidden="true">
    <span class="progress__fill" :style="{ width: `${percent}%` }" />
  </span>
</template>

<style scoped>
.progress {
  display: block;
  height: 4px;
  background-color: var(--color-border);
}

.progress__fill {
  display: block;
  height: 100%;
  background-color: var(--color-ink);
  transition: width var(--transition-med);
}
</style>
