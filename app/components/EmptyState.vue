<script setup lang="ts">
interface Props {
  title: string
  description: string
  variant?: 'empty' | 'error'
  actionLabel?: string
  actionTo?: string
}

withDefaults(defineProps<Props>(), {
  variant: 'empty',
  actionLabel: '',
  actionTo: ''
})

const emit = defineEmits<{
  action: []
}>()
</script>

<template>
  <div
    class="empty-state"
    :class="{ 'empty-state--error': variant === 'error' }"
    :role="variant === 'error' ? 'alert' : 'status'"
  >
    <div class="empty-state__icon" aria-hidden="true">
      <span
        class="ikea-icon"
        :class="variant === 'error' ? 'ikea-icon--alert' : 'ikea-icon--package'"
      />
    </div>

    <h2 class="empty-state__title">{{ title }}</h2>
    <p class="empty-state__desc">{{ description }}</p>

    <div class="empty-state__actions">
      <slot name="actions">
        <NuxtLink
          v-if="actionLabel && actionTo"
          :to="actionTo"
          class="btn-ikea-dark"
        >
          {{ actionLabel }}
        </NuxtLink>
        <button
          v-else-if="actionLabel"
          type="button"
          class="btn-ikea-dark"
          @click="emit('action')"
        >
          {{ actionLabel }}
        </button>
      </slot>
    </div>
  </div>
</template>

<style scoped>
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 3rem 1.5rem;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
}

.empty-state--error {
  border-color: var(--color-ikea-red);
}

.empty-state__icon {
  margin-bottom: 1rem;
  color: var(--color-ink);
  font-size: 2.25rem;
}

.empty-state--error .empty-state__icon {
  color: var(--color-ikea-red);
}

.empty-state__title {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--color-ink);
}

.empty-state__desc {
  margin: 0.5rem 0 0;
  max-width: 48ch;
  color: var(--color-ink-secondary);
  font-size: 0.9375rem;
}

.empty-state__actions {
  margin-top: 1.5rem;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
}
</style>
