<script setup lang="ts">
withDefaults(defineProps<{ value: number; old?: boolean }>(), { old: false })
const { formatPrice } = useCurrency()
</script>

<template>
  <s v-if="old" class="price-text price-old">{{ formatPrice(value) }}</s>
  <span v-else class="price-text">{{ formatPrice(value) }}</span>
</template>

<style scoped>
.price-old {
  color: var(--color-ink-muted);
}
</style>
