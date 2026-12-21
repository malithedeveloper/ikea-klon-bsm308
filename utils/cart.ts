import type { CartItem } from '~/types'

export const isSameLine = (a: Pick<CartItem, 'productId' | 'selectedColor'>, b: Pick<CartItem, 'productId' | 'selectedColor'>) =>
  a.productId === b.productId && a.selectedColor === b.selectedColor

// Giris yapinca misafir sepeti hesaptaki sepetle birlesir. Ayni satirda buyuk adet kalir,
// toplama yapilmaz: aksi halde her giriste adetler katlanirdi.
export function mergeCarts(account: CartItem[], guest: CartItem[]): CartItem[] {
  const merged = account.map((item) => ({ ...item }))
  for (const item of guest) {
    const existing = merged.find((entry) => isSameLine(entry, item))
    if (existing) existing.quantity = Math.min(Math.max(existing.quantity, item.quantity), item.stock)
    else merged.push({ ...item })
  }
  return merged
}
