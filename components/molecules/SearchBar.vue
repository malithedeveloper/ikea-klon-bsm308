<script setup lang="ts">
withDefaults(defineProps<{ inputId: string; placeholder?: string }>(), { placeholder: 'Ürün Ara' })
const model = defineModel<string>({ required: true })
const emit = defineEmits<{ search: []; clear: []; focus: [] }>()

const clear = () => {
  model.value = ''
  emit('clear')
}
</script>

<template>
  <form class="search-form" role="search" @submit.prevent="emit('search')">
    <button type="submit" class="search-form__btn" aria-label="Aramayı başlat">
      <AppIcon name="search" />
    </button>
    <label :for="inputId" class="sr-only">{{ placeholder }}</label>
    <input
      :id="inputId"
      v-model="model"
      type="search"
      class="search-form__input"
      :placeholder="placeholder"
      autocomplete="off"
      maxlength="100"
      @focus="emit('focus')"
    >
    <button v-if="model" type="button" class="search-form__btn" aria-label="Arama metnini temizle" @click="clear">
      <AppIcon name="close" />
    </button>
  </form>
</template>

<style scoped>
.search-form {
  display: flex;
  align-items: center;
  width: 100%;
  height: 48px;
  border: 1px solid transparent;
  border-radius: var(--radius-pill);
  background-color: var(--color-surface);
}

.search-form:focus-within {
  border-color: var(--color-ink);
  background-color: var(--color-bg);
}

.search-form__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  border: 0;
  border-radius: var(--radius-full);
  background: none;
  font-size: 1.15rem;
}

.search-form__input {
  flex: 1;
  min-width: 0;
  height: 100%;
  border: 0;
  outline: 0;
  background: none;
}

.search-form__input::-webkit-search-cancel-button {
  display: none;
}
</style>
