import type { CartItem, OrderTotals, ShippingMethod, ShippingMethodId } from '~/types'

export const FREE_SHIPPING_THRESHOLD = 5000

export const SHIPPING_METHODS: ShippingMethod[] = [
  { id: 'standard', title: 'Standart teslimat', description: '3-5 iş günü. 5.000₺ ve üzeri ücretsiz.', fee: 149 },
  { id: 'express', title: 'Hızlı teslimat', description: '1-2 iş günü.', fee: 299 },
  { id: 'pickup', title: 'Mağazadan teslim al', description: 'Aynı gün hazır, ücretsiz.', fee: 0 }
]

export function calculateShippingFee(subtotal: number, method: ShippingMethodId = 'standard'): number {
  if (subtotal <= 0) return 0
  if (method === 'standard' && subtotal >= FREE_SHIPPING_THRESHOLD) return 0
  return SHIPPING_METHODS.find((entry) => entry.id === method)?.fee ?? 0
}

export function calculateTotals(items: CartItem[], method: ShippingMethodId = 'standard'): OrderTotals {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shippingFee = calculateShippingFee(subtotal, method)
  return { itemCount, subtotal, shippingFee, grandTotal: subtotal + shippingFee }
}
