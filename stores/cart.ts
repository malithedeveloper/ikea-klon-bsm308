import { doc, getDoc, setDoc } from 'firebase/firestore/lite'
import type { CartItem, Product } from '~/types'

const STORAGE_KEY = 'ikea-bsm308-cart-v1'

// Pinia arayuzun anlik durumunu tutar. Kalici kopya misafirde localStorage'da, uyede Firestore'dadir.
export const useCartStore = defineStore('cart', () => {
  const toast = useToast()
  const items = ref<CartItem[]>([])
  const accountId = ref<string | null>(null)
  let writeQueue: Promise<void> = Promise.resolve()

  const totals = computed(() => calculateTotals(items.value))
  const totalItems = computed(() => totals.value.itemCount)
  const isEmpty = computed(() => items.value.length === 0)
  const totalSavings = computed(() =>
    items.value.reduce(
      (sum, item) => sum + Math.max(0, (item.originalPrice ?? item.price) - item.price) * item.quantity,
      0
    )
  )
  const remainingForFreeShipping = computed(() => Math.max(0, FREE_SHIPPING_THRESHOLD - totals.value.subtotal))

  const persist = () => {
    const snapshot = items.value.map((item) => ({ ...item }))
    const owner = accountId.value
    if (!owner) {
      writeStorage(STORAGE_KEY, snapshot)
      return
    }
    // Yazmalar siraya girer; hizli tiklamada eski istek yenisinin ustune yazamaz.
    const { db } = useFirebase()
    writeQueue = writeQueue
      .then(() => setDoc(doc(db, 'carts', owner), { items: snapshot, updatedAt: new Date().toISOString() }))
      .catch((error: unknown) => toast.error(`Sepet kaydedilemedi: ${toFirebaseMessage(error)}`))
  }

  const hydrateGuest = () => {
    const saved = readStorage(STORAGE_KEY)
    if (Array.isArray(saved)) items.value = saved as CartItem[]
  }

  const connectAccount = async (uid: string) => {
    const snapshot = await getDoc(doc(useFirebase().db, 'carts', uid))
    const stored = (snapshot.data()?.items ?? []) as CartItem[]
    const guest = items.value
    items.value = mergeCarts(stored, guest)
    accountId.value = uid
    if (guest.length > 0) {
      persist()
      writeStorage(STORAGE_KEY, [])
    }
  }

  const disconnectAccount = () => {
    if (!accountId.value) return
    accountId.value = null
    items.value = []
  }

  const addItem = (product: Product, quantity = 1, color = product.colors[0]?.name ?? 'Standart'): boolean => {
    if (product.stock <= 0) {
      toast.error(`${product.series} şu anda stokta yok.`)
      return false
    }
    const line = { productId: product.id, selectedColor: color }
    const existing = items.value.find((item) => isSameLine(item, line))
    if (existing) {
      existing.quantity = Math.min(existing.quantity + quantity, product.stock)
    } else {
      items.value.push({
        ...line,
        slug: product.slug,
        series: product.series,
        name: product.name,
        subtitle: product.subtitle,
        price: product.price,
        originalPrice: product.originalPrice,
        image: product.images[0] ?? '',
        quantity: Math.min(Math.max(1, quantity), product.stock),
        stock: product.stock
      })
    }
    persist()
    toast.success(`${product.series} (${color}) sepete eklendi.`, { linkLabel: 'Sepete git', linkTo: '/sepet' })
    return true
  }

  const removeItem = (line: CartItem) => {
    items.value = items.value.filter((item) => !isSameLine(item, line))
    persist()
  }

  const updateQuantity = (line: CartItem, quantity: number) => {
    const target = items.value.find((item) => isSameLine(item, line))
    if (!target) return
    target.quantity = Math.min(Math.max(1, quantity), target.stock)
    persist()
  }

  const clear = () => {
    items.value = []
    persist()
  }

  return {
    items, totals, totalItems, isEmpty, totalSavings, remainingForFreeShipping,
    hydrateGuest, connectAccount, disconnectAccount, addItem, removeItem, updateQuantity, clear
  }
})
