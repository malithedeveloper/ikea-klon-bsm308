<script setup lang="ts">
withDefaults(defineProps<{ invalid?: boolean }>(), { invalid: false })
const model = defineModel<string>({ required: true })
</script>

<template>
  <textarea v-model="model" rows="4" class="form-control" :aria-invalid="invalid" />
</template>

<style scoped>
.form-control {
  resize: vertical;
}
</style>
