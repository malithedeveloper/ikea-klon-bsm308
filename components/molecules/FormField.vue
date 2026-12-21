<script setup lang="ts">
const props = withDefaults(defineProps<{ label: string; error?: string; hint?: string }>(), {
  error: '',
  hint: ''
})

const id = useId()
// Slot icindeki alana v-bind ile verilir: etiket, hata ve alan birbirine baglanir.
const field = computed(() => ({
  id,
  invalid: Boolean(props.error),
  'aria-describedby': props.error || props.hint ? `${id}-note` : undefined
}))
</script>

<template>
  <div class="field">
    <label :for="id" class="field__label">{{ label }}</label>
    <slot :field="field" />
    <p v-if="error" :id="`${id}-note`" class="field__error">{{ error }}</p>
    <p v-else-if="hint" :id="`${id}-note`" class="field__hint">{{ hint }}</p>
  </div>
</template>

<style scoped>
.field {
  display: grid;
  gap: 0.35rem;
  align-content: start;
}

.field__label {
  font-weight: 700;
}

.field__error,
.field__hint {
  margin: 0;
  font-size: 0.8125rem;
}

.field__error {
  color: var(--color-ikea-red);
}

.field__hint {
  color: var(--color-ink-muted);
}
</style>
