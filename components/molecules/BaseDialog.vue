<script setup lang="ts">
interface Props {
  open: boolean
  title: string
  placement?: 'left' | 'right' | 'center'
}

const props = withDefaults(defineProps<Props>(), { placement: 'right' })
const emit = defineEmits<{ close: [] }>()
const dialog = ref<HTMLDialogElement | null>(null)

// Yerlesik <dialog>: odak hapsi, Escape ile kapanma ve arka planin etkisizlesmesi tarayicidan gelir.
const sync = () => {
  if (props.open && !dialog.value?.open) dialog.value?.showModal()
  if (!props.open && dialog.value?.open) dialog.value.close()
}

watch(() => props.open, sync, { flush: 'post' })
onMounted(sync)
</script>

<template>
  <dialog
    ref="dialog"
    class="dialog"
    :class="`dialog--${placement}`"
    :aria-label="title"
    @close="emit('close')"
    @click.self="emit('close')"
  >
    <div v-if="open" class="dialog__panel">
      <header class="dialog__head">
        <slot name="header">
          <h2 class="dialog__title">{{ title }}</h2>
        </slot>
        <button type="button" class="dialog__close" :aria-label="`${title} penceresini kapat`" @click="emit('close')">
          <AppIcon name="close" />
        </button>
      </header>
      <div class="dialog__body"><slot /></div>
      <footer v-if="$slots.footer" class="dialog__foot"><slot name="footer" /></footer>
    </div>
  </dialog>
</template>

<style scoped>
.dialog {
  max-width: none;
  max-height: none;
  padding: 0;
  border: 0;
  background-color: var(--color-bg);
  color: var(--color-ink);
}

.dialog::backdrop {
  background-color: rgba(17, 17, 17, 0.55);
}

.dialog--left,
.dialog--right {
  width: min(480px, 100vw);
  height: 100dvh;
}

.dialog--right {
  margin: 0 0 0 auto;
}

.dialog--left {
  margin: 0 auto 0 0;
}

.dialog--center {
  width: min(760px, calc(100vw - 2rem));
  max-height: calc(100dvh - 2rem);
  margin: auto;
  border-radius: var(--radius-md);
}

.dialog[open].dialog--right {
  animation: from-right 300ms cubic-bezier(0.22, 1, 0.36, 1);
}

.dialog[open].dialog--left {
  animation: from-left 300ms cubic-bezier(0.22, 1, 0.36, 1);
}

.dialog__panel {
  display: flex;
  flex-direction: column;
  height: 100%;
  max-height: inherit;
}

.dialog__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem 1.5rem;
}

.dialog__title {
  margin: 0;
  font-size: 1.375rem;
  line-height: 1.3;
}

.dialog__close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  border: 0;
  border-radius: var(--radius-full);
  background: none;
  font-size: 1.1rem;
}

.dialog__close:hover {
  background-color: var(--color-surface);
}

.dialog__body {
  flex: 1;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 0.5rem 1.5rem 1.5rem;
}

.dialog__foot {
  padding: 1rem 1.5rem;
  border-top: 1px solid var(--color-border);
}

@keyframes from-right {
  from { transform: translateX(100%); }
}

@keyframes from-left {
  from { transform: translateX(-100%); }
}
</style>
