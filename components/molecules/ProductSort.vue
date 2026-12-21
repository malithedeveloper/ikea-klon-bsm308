<script setup lang="ts">
import type { SortOption } from '~/types'

const model = defineModel<SortOption>({ required: true })
</script>

<template>
  <div class="radio-list" role="radiogroup" aria-label="Sıralama">
    <AppRadio v-for="option in SORT_OPTIONS" :key="option.value" v-model="model" name="product-sort" :value="option.value">
      {{ option.label }}
    </AppRadio>
  </div>
</template>

<style scoped>
.radio-list {
  display: grid;
  gap: 0.6rem;
}
</style>
