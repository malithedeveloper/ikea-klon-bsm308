<script setup lang="ts">
interface Props {
  modelValue: number
  min?: number
  max?: number
  disabled?: boolean
  label?: string
}

const props = withDefaults(defineProps<Props>(), {
  min: 1,
  max: 99,
  disabled: false,
  label: 'Ürün adedi'
})

const emit = defineEmits<{
  'update:modelValue': [value: number]
}>()

const decrement = () => {
  if (props.disabled || props.modelValue <= props.min) return
  emit('update:modelValue', props.modelValue - 1)
}

const increment = () => {
  if (props.disabled || props.modelValue >= props.max) return
  emit('update:modelValue', props.modelValue + 1)
}
</script>

<template>
  <div class="qty-selector" role="group" :aria-label="label">
    <button
      type="button"
      class="qty-selector__btn"
      :disabled="disabled || modelValue <= min"
      aria-label="Adedi azalt"
      @click="decrement"
    >
      <span class="ikea-icon ikea-icon--minus" aria-hidden="true" />
    </button>
    <span class="qty-selector__value price-text" aria-live="polite">
      {{ modelValue }}
    </span>
    <button
      type="button"
      class="qty-selector__btn"
      :disabled="disabled || modelValue >= max"
      aria-label="Adedi artır"
      @click="increment"
    >
      <span class="ikea-icon ikea-icon--plus" aria-hidden="true" />
    </button>
  </div>
</template>

<style scoped>
.qty-selector {
  display: inline-flex;
  align-items: center;
  border: 1.5px solid var(--color-border-strong);
  border-radius: var(--radius-pill);
  background-color: var(--color-bg);
}

.qty-selector__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: 0;
  background: transparent;
  border-radius: var(--radius-full);
  color: var(--color-ink);
  transition: background-color var(--transition-fast);
}

.qty-selector__btn:hover:not(:disabled) {
  background-color: var(--color-surface);
}

.qty-selector__btn:disabled {
  color: var(--color-border-strong);
  opacity: 0.45;
  cursor: not-allowed;
}

.qty-selector__value {
  min-width: 2.25rem;
  text-align: center;
  font-weight: 700;
  font-size: 0.9375rem;
}
</style>
