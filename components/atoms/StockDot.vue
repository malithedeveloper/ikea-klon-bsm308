<script setup lang="ts">
const props = defineProps<{ stock: number }>()
const level = computed(() => (props.stock <= 0 ? 'out' : props.stock <= 4 ? 'low' : 'ok'))
</script>

<template>
  <span class="stock-dot" :class="`stock-dot--${level}`" aria-hidden="true" />
</template>

<style scoped>
.stock-dot {
  display: inline-block;
  width: 10px;
  height: 10px;
  flex-shrink: 0;
  border-radius: var(--radius-full);
}

.stock-dot--ok { background-color: var(--color-stock-ok); }
.stock-dot--low { background-color: #e08700; }
.stock-dot--out { background-color: var(--color-ikea-red); }
</style>
