import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import type { CartItem, Product } from '../../shared/types'

const STORAGE_KEY = 'ikea-bsm308-cart-v1'
const FREE_SHIPPING_THRESHOLD = 5000
const STANDARD_SHIPPING_FEE = 149

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])
  const hydrated = ref(false)
  const notice = ref<string>('')
  let noticeTimer: ReturnType<typeof setTimeout> | null = null

  const showNotice = (message: string) => {
    notice.value = message
    if (noticeTimer) clearTimeout(noticeTimer)
    noticeTimer = setTimeout(() => {
      notice.value = ''
    }, 3200)
  }

  // SSR hidrasyon uyumsuzlugunu onlemek icin localStorage yalnizca istemcide okunur.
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
        // Depolama kotasi doluysa sessizce bellekte devam eder.
      }
    },
    { deep: true }
  )

  const totalItems = computed(() =>
    items.value.reduce((sum, item) => sum + item.quantity, 0)
  )

  const subtotal = computed(() =>
    items.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
  )

  const totalSavings = computed(() =>
    items.value.reduce((sum, item) => {
      if (!item.originalPrice || item.originalPrice <= item.price) return sum
      return sum + (item.originalPrice - item.price) * item.quantity
    }, 0)
  )

  const shippingFee = computed(() => {
    if (items.value.length === 0) return 0
    return subtotal.value >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE
  })

  const remainingForFreeShipping = computed(() => {
    if (subtotal.value >= FREE_SHIPPING_THRESHOLD) return 0
    return FREE_SHIPPING_THRESHOLD - subtotal.value
  })

  const grandTotal = computed(() => subtotal.value + shippingFee.value)

  const addItem = (product: Product, quantity = 1, selectedColor?: string) => {
    if (product.stock <= 0) {
      showNotice(`${product.series} şu anda stokta bulunmuyor.`)
      return
    }
    const colorName = selectedColor || product.colors[0]?.name || 'Standart'
    const existing = items.value.find(
      (entry) => entry.productId === product.id && entry.selectedColor === colorName
    )

    if (existing) {
      const nextQty = Math.min(existing.quantity + quantity, product.stock)
      existing.quantity = nextQty
    } else {
      items.value.push({
        productId: product.id,
        slug: product.slug,
        series: product.series,
        name: product.name,
        subtitle: product.subtitle,
        price: product.price,
        originalPrice: product.originalPrice,
        image: product.images[0] ?? '',
        selectedColor: colorName,
        quantity: Math.min(Math.max(1, quantity), product.stock),
        stock: product.stock
      })
    }
    showNotice(`${product.series} (${colorName}) sepete eklendi.`)
  }

  const updateQuantity = (productId: number, selectedColor: string, quantity: number) => {
    const target = items.value.find(
      (entry) => entry.productId === productId && entry.selectedColor === selectedColor
    )
    if (!target) return
    if (quantity <= 0) {
      removeItem(productId, selectedColor)
      return
    }
    target.quantity = Math.min(quantity, target.stock)
  }

  const removeItem = (productId: number, selectedColor: string) => {
    const removed = items.value.find(
      (entry) => entry.productId === productId && entry.selectedColor === selectedColor
    )
    items.value = items.value.filter(
      (entry) => !(entry.productId === productId && entry.selectedColor === selectedColor)
    )
    if (removed) {
      showNotice(`${removed.series} sepetten çıkarıldı.`)
    }
  }

  const clearCart = (silent = false) => {
    items.value = []
    if (!silent) {
      showNotice('Alışveriş sepetiniz temizlendi.')
    }
  }

  const dismissNotice = () => {
    notice.value = ''
  }

  return {
    items,
    hydrated,
    notice,
    totalItems,
    subtotal,
    totalSavings,
    shippingFee,
    remainingForFreeShipping,
    grandTotal,
    freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
    hydrate,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    dismissNotice
  }
})
