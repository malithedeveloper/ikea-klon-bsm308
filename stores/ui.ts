import type { Product, Toast } from '~/types'

const LOCATION_KEY = 'ikea-bsm308-location-v1'
const TOAST_DURATION = 3500
const MAX_COMPARE = 3

export type NavDrawerTab = 'main' | 'urunler' | 'odalar'
export type Overlay = 'nav' | 'location' | 'account' | 'cart' | 'login' | 'quickView'

export const useUiStore = defineStore('ui', () => {
  // Tek deger tutuldugu icin ayni anda iki cekmece acik kalamaz.
  const activeOverlay = ref<Overlay | null>(null)
  const navDrawerTab = ref<NavDrawerTab>('main')
  const quickViewProduct = ref<Product | null>(null)

  const selectedCity = ref('')
  const selectedDistrict = ref('')

  const compareMode = ref(false)
  const compareIds = ref<number[]>([])

  const toasts = ref<Toast[]>([])
  let nextToastId = 1

  const open = (overlay: Exclude<Overlay, 'nav' | 'quickView'>) => {
    activeOverlay.value = overlay
  }

  const openNav = (tab: NavDrawerTab = 'main') => {
    navDrawerTab.value = tab
    activeOverlay.value = 'nav'
  }

  const openQuickView = (product: Product) => {
    quickViewProduct.value = product
    activeOverlay.value = 'quickView'
  }

  const close = () => {
    activeOverlay.value = null
  }

  const hydrate = () => {
    const saved = readStorage(LOCATION_KEY)
    if (typeof saved !== 'object' || saved === null) return
    if ('city' in saved && typeof saved.city === 'string') selectedCity.value = saved.city
    if ('district' in saved && typeof saved.district === 'string') selectedDistrict.value = saved.district
  }

  const saveLocation = (city: string, district: string) => {
    selectedCity.value = city
    selectedDistrict.value = district
    writeStorage(LOCATION_KEY, { city, district })
  }

  const toggleCompareProduct = (productId: number) => {
    if (compareIds.value.includes(productId)) {
      compareIds.value = compareIds.value.filter((id) => id !== productId)
    } else if (compareIds.value.length < MAX_COMPARE) {
      compareIds.value = [...compareIds.value, productId]
    }
  }

  const clearCompare = () => {
    compareIds.value = []
    compareMode.value = false
  }

  const dismissToast = (id: number) => {
    toasts.value = toasts.value.filter((toast) => toast.id !== id)
  }

  const pushToast = (toast: Omit<Toast, 'id'>) => {
    const id = nextToastId++
    toasts.value = [...toasts.value.slice(-2), { ...toast, id }]
    setTimeout(() => dismissToast(id), TOAST_DURATION)
  }

  return {
    activeOverlay, navDrawerTab, quickViewProduct, selectedCity, selectedDistrict,
    compareMode, compareIds, toasts,
    open, openNav, openQuickView, close, hydrate, saveLocation,
    toggleCompareProduct, clearCompare, pushToast, dismissToast
  }
})
