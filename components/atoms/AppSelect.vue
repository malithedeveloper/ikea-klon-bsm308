<script setup lang="ts">
interface Props {
  options: { value: string; label: string }[]
  placeholder?: string
  invalid?: boolean
}

withDefaults(defineProps<Props>(), { placeholder: '', invalid: false })
const model = defineModel<string>({ required: true })
</script>

<template>
  <select v-model="model" class="form-control" :aria-invalid="invalid">
    <option v-if="placeholder" value="">{{ placeholder }}</option>
    <option v-for="option in options" :key="option.value" :value="option.value">{{ option.label }}</option>
  </select>
</template>
