<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Product } from '../../shared/types'

interface Props {
  product: Product
  bordered?: boolean
  showLabel?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  bordered: false,
  showLabel: false
})

const emit = defineEmits<{
  toggle: [isNowFavorite: boolean]
}>()

const favoritesStore = useFavoritesStore()
const active = computed(() => favoritesStore.isFavorite(props.product.id))
const popping = ref(false)

const handleClick = () => {
  const nextState = favoritesStore.toggleFavorite(props.product)
  popping.value = false
  requestAnimationFrame(() => {
    popping.value = true
  })
  setTimeout(() => {
    popping.value = false
  }, 360)
  emit('toggle', nextState)
}
</script>

<template>
  <button
    type="button"
    class="fav-btn"
    :class="{
      'fav-btn--active': active,
      'fav-btn--bordered': bordered,
      'fav-btn--with-label': showLabel
    }"
    :aria-pressed="active"
    :aria-label="active ? `${product.name} favorilerden çıkar` : `${product.name} favorilere ekle`"
    :title="active ? 'Favorilerden çıkar' : 'Favorilere ekle'"
    @click.stop="handleClick"
  >
    <span
      class="ikea-icon fav-btn__glyph"
      :class="[active ? 'ikea-icon--fav-filled' : 'ikea-icon--fav', { 'fav-btn__glyph--pop': popping }]"
      aria-hidden="true"
    />
    <span v-if="showLabel" class="fav-btn__label">
      {{ active ? 'Favorilerde' : 'Favorilere Ekle' }}
    </span>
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

.fav-btn--with-label {
  padding-inline: 1.15rem;
  border-radius: var(--radius-pill);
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

.fav-btn__label {
  font-size: 0.875rem;
  font-weight: 700;
}
</style>
