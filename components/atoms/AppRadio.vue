<script setup lang="ts" generic="T extends string | number">
defineProps<{ value: T; name: string }>()
const model = defineModel<T>({ required: true })
</script>

<template>
  <label class="radio">
    <input v-model="model" type="radio" :name="name" :value="value">
    <span class="radio__content"><slot /></span>
  </label>
</template>

<style scoped>
.radio {
  display: flex;
  align-items: flex-start;
  gap: 0.6rem;
  min-height: 28px;
  cursor: pointer;
}

.radio input {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
  accent-color: var(--color-ink);
}

.radio__content {
  flex: 1;
  min-width: 0;
}
</style>
