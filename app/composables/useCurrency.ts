const turkishNumberFormatter = new Intl.NumberFormat('tr-TR', {
  minimumFractionDigits: 0,
  maximumFractionDigits: 0
})

export function useCurrency() {
  // Referans IKEA Turkiye sitesindeki TL sembol bicimiyle (orn. 24.999₺) fiyat uretir.
  const formatPrice = (value: number): string => {
    return `${turkishNumberFormatter.format(Math.round(value))}₺`
  }

  const getDiscountPercent = (price: number, originalPrice: number | null): number | null => {
    if (!originalPrice || originalPrice <= price) return null
    return Math.round(((originalPrice - price) / originalPrice) * 100)
  }

  return {
    formatPrice,
    getDiscountPercent
  }
}
