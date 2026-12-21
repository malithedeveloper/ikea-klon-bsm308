import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import type { Product } from '../../shared/types'

const STORAGE_KEY = 'ikea-bsm308-favorites-v1'

export const useFavoritesStore = defineStore('favorites', () => {
  const items = ref<Product[]>([])
  const hydrated = ref(false)

  const hydrate = () => {
    if (!import.meta.client || hydrated.value) return
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed)) {
          items.value = parsed
        }
      }
    } catch {
      items.value = []
    }
    hydrated.value = true
  }

  watch(
    items,
    (nextItems) => {
      if (!import.meta.client || !hydrated.value) return
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(nextItems))
      } catch {
        // Depolama sinirina ulasildiginda yalnizca oturum icinde tutulur.
      }
    },
    { deep: true }
  )

  const count = computed(() => items.value.length)
  const favoriteIds = computed(() => new Set(items.value.map((item) => item.id)))

  const isFavorite = (productId: number): boolean => {
    return favoriteIds.value.has(productId)
  }

  const toggleFavorite = (product: Product): boolean => {
    if (isFavorite(product.id)) {
      items.value = items.value.filter((item) => item.id !== product.id)
      return false
    }
    items.value.unshift(product)
    return true
  }

  const removeFavorite = (productId: number) => {
    items.value = items.value.filter((item) => item.id !== productId)
  }

  const clearFavorites = () => {
    items.value = []
  }

  return {
    items,
    hydrated,
    count,
    favoriteIds,
    hydrate,
    isFavorite,
    toggleFavorite,
    removeFavorite,
    clearFavorites
  }
})
