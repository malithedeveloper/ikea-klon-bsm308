<script setup lang="ts">
import type { BreadcrumbItem } from '../../shared/types'

interface Props {
  items: BreadcrumbItem[]
}

defineProps<Props>()
</script>

<template>
  <nav class="breadcrumb" aria-label="Sayfa yolu">
    <ol class="breadcrumb__list">
      <li
        v-for="(item, index) in items"
        :key="`${item.label}-${index}`"
        class="breadcrumb__item"
      >
        <NuxtLink
          v-if="item.to && index < items.length - 1"
          :to="item.to"
          class="breadcrumb__link"
        >
          {{ item.label }}
        </NuxtLink>
        <span
          v-else
          class="breadcrumb__current"
          aria-current="page"
        >
          {{ item.label }}
        </span>
        <span
          v-if="index < items.length - 1"
          class="breadcrumb__sep"
          aria-hidden="true"
        >
          ›
        </span>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
.breadcrumb {
  padding-block: 0.85rem;
}

.breadcrumb__list {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.35rem 0.4rem;
  list-style: none;
  margin: 0;
  padding: 0;
  font-size: 0.8125rem;
  color: var(--color-ink-secondary);
}

.breadcrumb__item {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-width: 0;
}

.breadcrumb__link {
  padding-block: 0.25rem;
  text-decoration: underline;
  text-underline-offset: 3px;
  text-decoration-color: transparent;
  transition: text-decoration-color var(--transition-fast), color var(--transition-fast);
}

.breadcrumb__link:hover {
  color: var(--color-ink);
  text-decoration-color: var(--color-ink);
}

.breadcrumb__current {
  color: var(--color-ink);
  font-weight: 600;
}

.breadcrumb__sep {
  color: var(--color-ink-muted);
}
</style>
