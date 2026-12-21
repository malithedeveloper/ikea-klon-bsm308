import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import type { CartItem } from '../../shared/types'

const AUTH_STORAGE_KEY = 'ikea-bsm308-auth-v1'
const ORDERS_STORAGE_KEY = 'ikea-bsm308-orders-v1'

export interface DemoUser {
  firstName: string
  lastName: string
  email: string
  phone: string
  city: string
  district: string
  memberNo: string
  createdAt: string
}

export interface DemoOrder {
  orderCode: string
  createdAt: string
  status: string
  customerName: string
  email: string
  phone: string
  address: string
  cardMasked: string
  installment: string
  items: CartItem[]
  totalItems: number
  subtotal: number
  shippingFee: number
  grandTotal: number
}

const generateMemberNo = () => {
  const n1 = Math.floor(1000 + Math.random() * 9000)
  const n2 = Math.floor(1000 + Math.random() * 9000)
  return `6275 9804 ${n1} ${n2}`
}

const deriveName = (identifier: string) => {
  const clean = identifier.trim()
  if (!clean) return { firstName: 'IKEA', lastName: 'Üyesi' }
  if (clean.includes('@')) {
    const prefix = clean.split('@')[0] || 'Üye'
    const formatted = prefix.replace(/[._-]+/g, ' ').trim()
    const parts = formatted.split(/\s+/)
    const first = parts[0] ? parts[0].charAt(0).toUpperCase() + parts[0].slice(1) : 'Üye'
    const last = parts.slice(1).join(' ')
    return { firstName: first, lastName: last }
  }
  if (/^[\d\s+()-]{7,}$/.test(clean)) {
    return { firstName: 'IKEA Üyesi', lastName: '' }
  }
  const parts = clean.split(/\s+/)
  const first = parts[0] ? parts[0].charAt(0).toUpperCase() + parts[0].slice(1) : 'Üye'
  const last = parts.slice(1).join(' ')
  return { firstName: first, lastName: last }
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref<DemoUser | null>(null)
  const orders = ref<DemoOrder[]>([])
  const hydrated = ref(false)

  const hydrate = () => {
    if (!import.meta.client || hydrated.value) return
    try {
      const rawUser = localStorage.getItem(AUTH_STORAGE_KEY)
      if (rawUser) {
        const parsed = JSON.parse(rawUser)
        if (parsed && typeof parsed.firstName === 'string') {
          user.value = parsed
        }
      }
      const rawOrders = localStorage.getItem(ORDERS_STORAGE_KEY)
      if (rawOrders) {
        const parsedOrders = JSON.parse(rawOrders)
        if (Array.isArray(parsedOrders)) {
          orders.value = parsedOrders
        }
      }
    } catch {
      user.value = null
      orders.value = []
    }
    hydrated.value = true
  }

  watch(
    user,
    (nextUser) => {
      if (!import.meta.client || !hydrated.value) return
      try {
        if (nextUser) {
          localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(nextUser))
        } else {
          localStorage.removeItem(AUTH_STORAGE_KEY)
        }
      } catch {
        // Yerel depolama yazilamazsa yalnizca bellekte tutulur.
      }
    },
    { deep: true }
  )

  watch(
    orders,
    (nextOrders) => {
      if (!import.meta.client || !hydrated.value) return
      try {
        localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(nextOrders))
      } catch {
        // Yerel depolama yazilamazsa yalnizca bellekte tutulur.
      }
    },
    { deep: true }
  )

  const isAuthenticated = computed(() => Boolean(user.value))
  const displayName = computed(() => user.value?.firstName || 'Üye')
  const fullName = computed(() =>
    user.value ? [user.value.firstName, user.value.lastName].filter(Boolean).join(' ') : ''
  )

  // Egitim demosu icin girilen herhangi bir rastgele ad, telefon, e-posta veya sifre ile oturum acar.
  const login = (payload: { identifier: string; password?: string; city?: string; district?: string }) => {
    const derived = deriveName(payload.identifier)
    const isEmail = payload.identifier.includes('@')
    const isPhone = /^[\d\s+()-]{7,}$/.test(payload.identifier.trim())
    user.value = {
      firstName: derived.firstName,
      lastName: derived.lastName,
      email: isEmail ? payload.identifier.trim() : `${derived.firstName.toLowerCase().replace(/[^a-z0-9]/g, '') || 'uye'}@ornek-ikea.local`,
      phone: isPhone ? payload.identifier.trim() : '530 000 00 00',
      city: payload.city || 'İstanbul',
      district: payload.district || 'Ümraniye',
      memberNo: generateMemberNo(),
      createdAt: new Date().toISOString()
    }
  }

  const register = (payload: {
    firstName: string
    lastName: string
    email: string
    phone: string
    city?: string
    district?: string
  }) => {
    const first = payload.firstName.trim() || 'IKEA'
    const last = payload.lastName.trim()
    user.value = {
      firstName: first.charAt(0).toUpperCase() + first.slice(1),
      lastName: last ? last.charAt(0).toUpperCase() + last.slice(1) : '',
      email: payload.email.trim() || `${first.toLowerCase().replace(/[^a-z0-9]/g, '') || 'uye'}@ornek-ikea.local`,
      phone: payload.phone.trim() || '530 000 00 00',
      city: payload.city || 'İstanbul',
      district: payload.district || 'Ümraniye',
      memberNo: generateMemberNo(),
      createdAt: new Date().toISOString()
    }
  }

  const logout = () => {
    user.value = null
  }

  const addOrder = (order: DemoOrder) => {
    orders.value = [order, ...orders.value]
  }

  return {
    user,
    orders,
    hydrated,
    isAuthenticated,
    displayName,
    fullName,
    hydrate,
    login,
    register,
    logout,
    addOrder
  }
})
