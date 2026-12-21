import { describe, expect, it } from 'vitest'
import type { CartItem } from '../types'
import { mergeCarts } from '../utils/cart'
import { calculateShippingFee, calculateTotals } from '../utils/pricing'
import { safeRedirect } from '../utils/redirect'
import { cardExpiry, cardNumber, email, password, phone } from '../utils/validators'

const item = (patch: Partial<CartItem> = {}): CartItem => ({
  productId: 1, slug: 'a', series: 'A', name: 'A', subtitle: '', price: 1000, originalPrice: null,
  image: '', selectedColor: 'Gri', quantity: 1, stock: 5, ...patch
})

describe('tutar hesabı', () => {
  it('5.000₺ eşiğinde standart teslimat ücretsizdir', () => {
    expect(calculateShippingFee(4999)).toBe(149)
    expect(calculateShippingFee(5000)).toBe(0)
    expect(calculateShippingFee(9000, 'express')).toBe(299)
    expect(calculateShippingFee(100, 'pickup')).toBe(0)
    expect(calculateShippingFee(0)).toBe(0)
  })

  it('ara toplam ile kargoyu toplar', () => {
    expect(calculateTotals([item({ quantity: 2 }), item({ productId: 2, price: 500 })])).toEqual({
      itemCount: 3, subtotal: 2500, shippingFee: 149, grandTotal: 2649
    })
  })
})

describe('sepet birleştirme', () => {
  it('aynı satırda büyük adedi korur, farklı rengi ayrı satır yapar', () => {
    const merged = mergeCarts([item({ quantity: 2 })], [item({ quantity: 3 }), item({ selectedColor: 'Bej' })])
    expect(merged.map((entry) => [entry.selectedColor, entry.quantity])).toEqual([['Gri', 3], ['Bej', 1]])
  })

  it('tekrar birleştirince adet artmaz', () => {
    const once = mergeCarts([item({ quantity: 2 })], [item({ quantity: 2 })])
    expect(mergeCarts(once, [item({ quantity: 2 })])).toEqual(once)
  })
})

describe('doğrulama kuralları', () => {
  it('e-posta, telefon ve şifre', () => {
    expect(email('a@b.com')).toBe('')
    expect(email('a@b')).not.toBe('')
    expect(phone('0532 123 45 67')).toBe('')
    expect(phone('123')).not.toBe('')
    expect(password('sifre1234')).toBe('')
    expect(password('sadeceharf')).not.toBe('')
  })

  it('kart numarasında Luhn denetimi yapar', () => {
    expect(cardNumber('4242 4242 4242 4242')).toBe('')
    expect(cardNumber('4242 4242 4242 4241')).not.toBe('')
  })

  it('kart son kullanma ayının sonuna kadar geçerlidir', () => {
    const rule = cardExpiry(() => new Date(2026, 11, 31))
    expect(rule('12/26')).toBe('')
    expect(rule('11/26')).not.toBe('')
    expect(rule('13/27')).not.toBe('')
  })
})

describe('yönlendirme güvenliği', () => {
  it('dış adresleri reddeder', () => {
    expect(safeRedirect('/sepet')).toBe('/sepet')
    for (const bad of ['//kotu.site', '/\\kotu.site', 'https://kotu.site', undefined]) {
      expect(safeRedirect(bad)).toBe('/')
    }
  })
})
