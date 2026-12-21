<script setup lang="ts">
withDefaults(defineProps<{ disabled?: boolean }>(), { disabled: false })
const model = defineModel<boolean>({ required: true })
</script>

<template>
  <label class="checkbox" :class="{ 'checkbox--disabled': disabled }">
    <input v-model="model" type="checkbox" :disabled="disabled">
    <span><slot /></span>
  </label>
</template>

<style scoped>
.checkbox {
  display: flex;
  align-items: flex-start;
  gap: 0.6rem;
  min-height: 28px;
  cursor: pointer;
}

.checkbox--disabled {
  cursor: not-allowed;
  color: var(--color-ink-muted);
}

.checkbox input {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
  accent-color: var(--color-ink);
}
</style>
