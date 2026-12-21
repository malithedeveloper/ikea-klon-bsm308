<script setup lang="ts">
withDefaults(defineProps<{ title: string; open?: boolean }>(), { open: false })
</script>

<template>
  <details class="accordion" :open="open">
    <summary class="accordion__summary">
      <span>{{ title }}</span>
      <AppIcon name="chevron-down" class="accordion__chevron" />
    </summary>
    <div class="accordion__body"><slot /></div>
  </details>
</template>

<style scoped>
.accordion {
  border-bottom: 1px solid var(--color-border);
}

.accordion__summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.25rem 0;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  list-style: none;
}

.accordion__summary::-webkit-details-marker {
  display: none;
}

.accordion__summary:hover {
  text-decoration: underline;
}

.accordion__chevron {
  transition: transform var(--transition-med);
}

.accordion[open] .accordion__chevron {
  transform: rotate(180deg);
}

.accordion__body {
  max-width: 70ch;
  padding-bottom: 1.25rem;
  color: var(--color-ink-secondary);
}
</style>
