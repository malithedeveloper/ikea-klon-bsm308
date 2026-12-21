<script setup lang="ts">
import type { ProductColor } from '~/types'

withDefaults(defineProps<{ colors: ProductColor[]; compact?: boolean }>(), { compact: false })
const model = defineModel<string>({ required: true })
</script>

<template>
  <div class="picker" role="group" aria-label="Renk seçimi">
    <button
      v-for="color in colors"
      :key="color.name"
      type="button"
      class="picker__btn"
      :class="{ 'picker__btn--active': model === color.name, 'picker__btn--compact': compact }"
      :aria-pressed="model === color.name"
      :aria-label="color.name"
      :title="color.name"
      @click="model = color.name"
    >
      <ColorSwatch :hex="color.hex" :size="compact ? 18 : 22" />
      <span v-if="!compact">{{ color.name }}</span>
    </button>
  </div>
</template>

<style scoped>
.picker {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.picker__btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 44px;
  padding: 0.4rem 0.8rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: none;
}

.picker__btn--compact {
  min-height: 30px;
  padding: 0.3rem;
  border-color: transparent;
}

.picker__btn--active {
  border-color: var(--color-ink);
  box-shadow: inset 0 0 0 1px var(--color-ink);
}
</style>
