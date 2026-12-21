<script setup lang="ts">
defineProps<{ steps: string[]; current: number }>()
</script>

<template>
  <ol class="steps" aria-label="Ödeme adımları">
    <li
      v-for="(step, index) in steps"
      :key="step"
      class="steps__item"
      :class="{ 'steps__item--active': index === current, 'steps__item--done': index < current }"
      :aria-current="index === current ? 'step' : undefined"
    >
      <span class="steps__num">
        <AppIcon v-if="index < current" name="check" />
        <template v-else>{{ index + 1 }}</template>
      </span>
      <span>{{ step }}</span>
    </li>
  </ol>
</template>

<style scoped>
.steps {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.75rem;
  margin: 0;
  padding: 0;
  list-style: none;
  color: var(--color-ink-muted);
}

.steps__item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.steps__num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border: 1px solid currentcolor;
  border-radius: var(--radius-full);
  font-weight: 700;
}

.steps__item--active {
  color: var(--color-ink);
  font-weight: 700;
}

.steps__item--active .steps__num {
  border-color: var(--color-ink);
  background-color: var(--color-ink);
  color: var(--color-white);
}

.steps__item--done {
  color: var(--color-stock-ok);
}
</style>
