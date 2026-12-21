<script setup lang="ts">
interface Props {
  active: boolean
  productName: string
  bordered?: boolean
}

withDefaults(defineProps<Props>(), { bordered: false })
const emit = defineEmits<{ toggle: [] }>()
const popping = ref(false)

const handleClick = () => {
  popping.value = true
  emit('toggle')
}
</script>

<template>
  <button
    type="button"
    class="fav-btn"
    :class="{
      'fav-btn--active': active,
      'fav-btn--bordered': bordered
    }"
    :aria-pressed="active"
    :aria-label="active ? `${productName} favorilerden çıkar` : `${productName} favorilere ekle`"
    :title="active ? 'Favorilerden çıkar' : 'Favorilere ekle'"
    @click.stop="handleClick"
  >
    <AppIcon
      :name="active ? 'fav-filled' : 'fav'"
      class="fav-btn__glyph"
      :class="{ 'fav-btn__glyph--pop': popping }"
      @animationend="popping = false"
    />
  </button>
</template>

<style scoped>
.fav-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  min-width: 44px;
  min-height: 44px;
  padding: 0;
  border: 1.5px solid transparent;
  border-radius: var(--radius-full);
  background: transparent;
  color: var(--color-ink);
  transition:
    background-color 180ms ease,
    color 180ms ease,
    border-color 180ms ease,
    transform 150ms cubic-bezier(0.4, 0, 0.2, 1);
}

.fav-btn:hover {
  background-color: var(--color-surface);
}

.fav-btn:active {
  transform: scale(0.9);
}

.fav-btn--bordered {
  border-color: var(--color-border-strong);
  background-color: var(--color-bg);
}

.fav-btn--active {
  color: var(--color-ikea-red);
}

.fav-btn--bordered.fav-btn--active {
  border-color: var(--color-ikea-red);
}

.fav-btn__glyph {
  font-size: 1.25rem;
  transition: transform 180ms ease;
}

.fav-btn__glyph--pop {
  animation: ikeaFavPop 340ms cubic-bezier(0.22, 1, 0.36, 1);
}
</style>
