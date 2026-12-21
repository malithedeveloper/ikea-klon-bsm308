import { doc, getDoc, setDoc } from 'firebase/firestore/lite'

const STORAGE_KEY = 'ikea-bsm308-favorites-v2'

// Yalnizca urun numaralari saklanir; ad, fiyat ve stok her zaman Express API'den guncel gelir.
export const useFavoritesStore = defineStore('favorites', () => {
  const toast = useToast()
  const ids = ref<number[]>([])
  const accountId = ref<string | null>(null)
  let writeQueue: Promise<void> = Promise.resolve()

  const count = computed(() => ids.value.length)
  const isFavorite = (productId: number): boolean => ids.value.includes(productId)

  const persist = () => {
    const productIds = [...ids.value]
    const owner = accountId.value
    if (!owner) {
      writeStorage(STORAGE_KEY, productIds)
      return
    }
    const { db } = useFirebase()
    writeQueue = writeQueue
      .then(() => setDoc(doc(db, 'favorites', owner), { productIds, updatedAt: new Date().toISOString() }))
      .catch((error: unknown) => toast.error(`Favoriler kaydedilemedi: ${toFirebaseMessage(error)}`))
  }

  const hydrateGuest = () => {
    const saved = readStorage(STORAGE_KEY)
    if (Array.isArray(saved)) ids.value = saved.filter((id): id is number => Number.isInteger(id))
  }

  const connectAccount = async (uid: string) => {
    const snapshot = await getDoc(doc(useFirebase().db, 'favorites', uid))
    const stored = (snapshot.data()?.productIds ?? []) as number[]
    const guest = ids.value
    ids.value = [...new Set([...guest, ...stored])]
    accountId.value = uid
    if (guest.length > 0) {
      persist()
      writeStorage(STORAGE_KEY, [])
    }
  }

  const disconnectAccount = () => {
    if (!accountId.value) return
    accountId.value = null
    ids.value = []
  }

  const toggle = (productId: number) => {
    ids.value = isFavorite(productId)
      ? ids.value.filter((id) => id !== productId)
      : [productId, ...ids.value]
    persist()
  }

  const clear = () => {
    ids.value = []
    persist()
  }

  return { ids, count, isFavorite, hydrateGuest, connectAccount, disconnectAccount, toggle, clear }
})
