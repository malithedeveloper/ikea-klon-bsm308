<script setup lang="ts">
import type { SortOption } from '../../shared/types'

interface Props {
  modelValue: SortOption
}

defineProps<Props>()

const emit = defineEmits<{
  'update:modelValue': [value: SortOption]
}>()

const options: { value: SortOption; label: string }[] = [
  { value: 'featured', label: 'Öne Çıkanlar' },
  { value: 'price-asc', label: 'Fiyat: Düşükten Yükseğe' },
  { value: 'price-desc', label: 'Fiyat: Yüksekten Düşüğe' },
  { value: 'name-asc', label: 'Ürün Adı: A-Z' },
  { value: 'name-desc', label: 'Ürün Adı: Z-A' },
  { value: 'newest', label: 'En Yeni Ürünler' }
]

const handleChange = (event: Event) => {
  const target = event.target as HTMLSelectElement
  emit('update:modelValue', target.value as SortOption)
}
</script>

<template>
  <div class="sort-control">
    <label for="product-sort-select" class="sort-control__label">Sıralama</label>
    <select
      id="product-sort-select"
      :value="modelValue"
      class="sort-control__select"
      @change="handleChange"
    >
      <option
        v-for="option in options"
        :key="option.value"
        :value="option.value"
      >
        {{ option.label }}
      </option>
    </select>
  </div>
</template>

<style scoped>
.sort-control {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
}

.sort-control__label {
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--color-ink);
  white-space: nowrap;
}

.sort-control__select {
  min-height: 44px;
  padding: 0.5rem 2.25rem 0.5rem 1rem;
  border: 1.5px solid var(--color-border-strong);
  border-radius: var(--radius-pill);
  background-color: var(--color-surface);
  color: var(--color-ink);
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
}

.sort-control__select:hover {
  background-color: var(--color-surface-hover);
}
</style>
