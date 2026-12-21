import type { ShippingMethodId } from '~/types'

// Odeme adimlari ayri sayfalar oldugu icin secimler sayfalar arasi ortak durumda tutulur.
// Kart bilgisi burada bilerek yok; yalnizca odeme sayfasinin kendi formunda durur.
export function useCheckout() {
  const cart = useCartStore()
  const orders = useOrders()
  const { addresses } = useAddresses()
  const addressId = useState<string>('checkout-address', () => '')
  const shippingMethod = useState<ShippingMethodId>('checkout-shipping', () => 'standard')

  const address = computed(() => addresses.value.find((entry) => entry.id === addressId.value) ?? null)
  const totals = computed(() => calculateTotals(cart.items, shippingMethod.value))

  const placeOrder = async (cardLastFour: string, installments: number): Promise<string> => {
    if (!address.value) throw new Error('Teslimat adresi seçilmedi.')
    const { id: _id, userId: _userId, ...addressSnapshot } = address.value
    return orders.create({
      items: cart.items.map((item) => ({ ...item })),
      address: addressSnapshot,
      shippingMethod: shippingMethod.value,
      cardLastFour,
      installments,
      totals: totals.value
    })
  }

  const reset = () => {
    addressId.value = ''
    shippingMethod.value = 'standard'
  }

  return { addressId, shippingMethod, address, totals, placeOrder, reset }
}
