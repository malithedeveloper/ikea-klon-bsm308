<script setup lang="ts">
interface Props {
  type?: 'text' | 'email' | 'password' | 'tel' | 'number' | 'search'
  invalid?: boolean
}

withDefaults(defineProps<Props>(), { type: 'text', invalid: false })
const model = defineModel<string>({ required: true })
</script>

<template>
  <input v-model="model" :type="type" class="form-control" :aria-invalid="invalid">
</template>
