<script setup lang="ts">
const model = defineModel<number>({ required: true })
const name = useId()
</script>

<template>
  <fieldset class="stars">
    <legend class="stars__legend">Puanınız</legend>
    <label v-for="star in 5" :key="star" class="stars__star" :class="{ 'stars__star--on': star <= model }">
      <input v-model="model" type="radio" class="sr-only" :name="name" :value="star">
      <span class="sr-only">{{ star }} yıldız</span>
      <span aria-hidden="true">★</span>
    </label>
  </fieldset>
</template>

<style scoped>
.stars {
  margin: 0;
  padding: 0;
  border: 0;
}

.stars__legend {
  padding: 0;
  font-weight: 700;
}

.stars__star {
  display: inline-block;
  padding: 0.15rem 0.3rem;
  font-family: Arial, sans-serif;
  font-size: 1.9rem;
  line-height: 1.2;
  color: var(--color-border);
  cursor: pointer;
}

.stars__star--on {
  color: var(--color-ink);
}

.stars__star:focus-within {
  outline: 2px solid var(--color-ikea-blue);
}
</style>
