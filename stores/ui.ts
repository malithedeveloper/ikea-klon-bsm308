import { ref, watch } from 'vue'
import { defineStore } from 'pinia'

const CITY_STORAGE_KEY = 'ikea-bsm308-location-v1'

export type NavDrawerTab = 'main' | 'urunler' | 'odalar'
export type InfoDrawerTopic = 'stores' | 'services' | 'delivery' | 'academic' | null

export const TURKEY_CITIES: Record<string, string[]> = {
  'İstanbul': ['Ümraniye', 'Bayrampaşa', 'Kartal', 'Beşiktaş', 'Kadıköy'],
  'Ankara': ['Mamak', 'Çankaya', 'Yenimahalle'],
  'İzmir': ['Bornova', 'Karşıyaka', 'Konak'],
  'Bursa': ['Osmangazi', 'Nilüfer'],
  'Antalya': ['Kepez', 'Muratpaşa'],
  'Kocaeli': ['İzmit', 'Gebze'],
  'Sakarya': ['Serdivan', 'Adapazarı']
}

export const useUiStore = defineStore('ui', () => {
  const navDrawerOpen = ref(false)
  const navDrawerTab = ref<NavDrawerTab>('main')
  const locationDrawerOpen = ref(false)
  const accountDrawerOpen = ref(false)
  const infoDrawerTopic = ref<InfoDrawerTopic>(null)

  const selectedCity = ref('')
  const selectedDistrict = ref('')
  const hydrated = ref(false)

  const compareMode = ref(false)
  const compareIds = ref<number[]>([])

  const hydrate = () => {
    if (!import.meta.client || hydrated.value) return
    try {
      const raw = localStorage.getItem(CITY_STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (parsed && typeof parsed.city === 'string') {
          selectedCity.value = parsed.city
          selectedDistrict.value = typeof parsed.district === 'string' ? parsed.district : ''
        }
      }
    } catch {
      // Gecersiz yerel veri varsa varsayilan bos konumla devam eder.
    }
    hydrated.value = true
  }

  watch([selectedCity, selectedDistrict], ([city, district]) => {
    if (!import.meta.client || !hydrated.value) return
    try {
      localStorage.setItem(CITY_STORAGE_KEY, JSON.stringify({ city, district }))
    } catch {
      // Depolama yazilamazsa yalnizca oturum icinde tutulur.
    }
  })

  const closeAllDrawers = () => {
    navDrawerOpen.value = false
    locationDrawerOpen.value = false
    accountDrawerOpen.value = false
    infoDrawerTopic.value = null
  }

  const openNavDrawer = (tab: NavDrawerTab = 'main') => {
    locationDrawerOpen.value = false
    accountDrawerOpen.value = false
    infoDrawerTopic.value = null
    navDrawerTab.value = tab
    navDrawerOpen.value = true
  }

  const openLocationDrawer = () => {
    closeAllDrawers()
    locationDrawerOpen.value = true
  }

  const openAccountDrawer = () => {
    closeAllDrawers()
    accountDrawerOpen.value = true
  }

  const openInfoDrawer = (topic: Exclude<InfoDrawerTopic, null>) => {
    closeAllDrawers()
    infoDrawerTopic.value = topic
  }

  const saveLocation = (city: string, district: string) => {
    selectedCity.value = city
    selectedDistrict.value = district
    locationDrawerOpen.value = false
  }

  const toggleCompareProduct = (productId: number) => {
    if (compareIds.value.includes(productId)) {
      compareIds.value = compareIds.value.filter((id) => id !== productId)
    } else if (compareIds.value.length < 3) {
      compareIds.value = [...compareIds.value, productId]
    }
  }

  const clearCompare = () => {
    compareIds.value = []
    compareMode.value = false
  }

  return {
    navDrawerOpen,
    navDrawerTab,
    locationDrawerOpen,
    accountDrawerOpen,
    infoDrawerTopic,
    selectedCity,
    selectedDistrict,
    compareMode,
    compareIds,
    hydrate,
    closeAllDrawers,
    openNavDrawer,
    openLocationDrawer,
    openAccountDrawer,
    openInfoDrawer,
    saveLocation,
    toggleCompareProduct,
    clearCompare
  }
})
