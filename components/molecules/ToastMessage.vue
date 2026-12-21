<script setup lang="ts">
import type { Toast } from '~/types'

defineProps<{ toast: Toast }>()
const emit = defineEmits<{ dismiss: [] }>()
</script>

<template>
  <div class="toast" :class="`toast--${toast.variant}`" :role="toast.variant === 'error' ? 'alert' : 'status'">
    <AppIcon :name="toast.variant === 'error' ? 'alert' : 'check'" />
    <span class="toast__text">{{ toast.message }}</span>
    <NuxtLink v-if="toast.linkTo" :to="toast.linkTo" class="toast__link" @click="emit('dismiss')">{{ toast.linkLabel }}</NuxtLink>
    <button type="button" class="toast__close" aria-label="Bildirimi kapat" @click="emit('dismiss')">
      <AppIcon name="close" />
    </button>
  </div>
</template>

<style scoped>
.toast {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem 0.5rem 0.5rem 1rem;
  border-radius: var(--radius-sm);
  background-color: var(--color-ink);
  color: var(--color-white);
  box-shadow: var(--shadow-popover);
}

.toast--error {
  background-color: var(--color-ikea-red);
}

.toast__text {
  flex: 1;
}

.toast__link {
  font-weight: 700;
  text-decoration: underline;
}

.toast__close {
  width: 44px;
  height: 44px;
  border: 0;
  background: none;
}
</style>
