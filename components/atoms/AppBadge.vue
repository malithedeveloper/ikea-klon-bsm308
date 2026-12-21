<script setup lang="ts">
withDefaults(defineProps<{ count: number; tone?: 'yellow' | 'blue' }>(), { tone: 'yellow' })
</script>

<template>
  <span class="count-badge" :class="`count-badge--${tone}`">{{ count > 99 ? '99+' : count }}</span>
</template>

<style scoped>
.count-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 18px;
  height: 18px;
  padding-inline: 4px;
  border-radius: var(--radius-full);
  font-size: 0.6875rem;
  font-weight: 700;
  line-height: 1;
}

.count-badge--yellow {
  background-color: var(--color-ikea-yellow);
  color: var(--color-ink);
}

.count-badge--blue {
  background-color: var(--color-ikea-blue);
  color: var(--color-white);
}
</style>
