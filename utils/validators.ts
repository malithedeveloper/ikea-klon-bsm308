// Her kural hata mesaji ya da bos metin dondurur.
export type Validator = (value: string) => string

export const digitsOf = (value: string): string => value.replace(/\D/g, '')

export const required = (label: string): Validator => (value) => (value.trim() ? '' : `${label} zorunludur.`)

export const minLength = (label: string, length: number): Validator => (value) =>
  value.trim().length >= length ? '' : `${label} en az ${length} karakter olmalıdır.`

export const email: Validator = (value) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()) ? '' : 'Geçerli bir e-posta adresi girin.'

export const phone: Validator = (value) =>
  /^0?5\d{9}$/.test(digitsOf(value)) ? '' : 'Telefonu 5XX XXX XX XX biçiminde girin.'

export const password: Validator = (value) => {
  if (value.length < 8) return 'Şifre en az 8 karakter olmalıdır.'
  return /[a-zA-ZçğıöşüÇĞİÖŞÜ]/.test(value) && /\d/.test(value) ? '' : 'Şifrede en az bir harf ve bir rakam olmalıdır.'
}

// Luhn denetimi: yazim hatalarini yakalar, kartin gercek oldugunu gostermez.
export const cardNumber: Validator = (value) => {
  const digits = digitsOf(value)
  if (digits.length !== 16) return 'Kart numarası 16 haneli olmalıdır.'
  const sum = [...digits].reverse().reduce((total, char, index) => {
    let digit = Number(char)
    if (index % 2 === 1) {
      digit *= 2
      if (digit > 9) digit -= 9
    }
    return total + digit
  }, 0)
  return sum % 10 === 0 ? '' : 'Kart numarası geçersiz.'
}

export const cardExpiry = (now: () => Date = () => new Date()): Validator => (value) => {
  const match = /^(\d{2})\/(\d{2})$/.exec(value)
  const month = Number(match?.[1])
  if (!match || month < 1 || month > 12) return 'Tarihi AA/YY biçiminde girin.'
  const firstDayAfterExpiry = new Date(2000 + Number(match[2]), month, 1)
  return firstDayAfterExpiry > now() ? '' : 'Kartın süresi dolmuş.'
}

export const cardCvv: Validator = (value) => (/^\d{3}$/.test(value) ? '' : 'CVV 3 haneli olmalıdır.')
