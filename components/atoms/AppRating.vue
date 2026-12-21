<script setup lang="ts">
const props = defineProps<{ value: number }>()
const percent = computed(() => `${(Math.min(5, Math.max(0, props.value)) / 5) * 100}%`)
</script>

<template>
  <span class="rating" role="img" :aria-label="`5 üzerinden ${value.toLocaleString('tr-TR')} puan`">
    <span aria-hidden="true">★★★★★</span>
    <span class="rating__fill" :style="{ width: percent }" aria-hidden="true">★★★★★</span>
  </span>
</template>

<style scoped>
.rating {
  position: relative;
  display: inline-block;
  color: var(--color-border);
  font-family: Arial, sans-serif;
  line-height: 1;
  letter-spacing: 1px;
  white-space: nowrap;
}

.rating__fill {
  position: absolute;
  inset: 0 auto 0 0;
  overflow: hidden;
  color: var(--color-ink);
}
</style>
