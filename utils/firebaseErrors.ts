const MESSAGES: Record<string, string> = {
  'auth/email-already-in-use': 'Bu e-posta ile bir hesap zaten var.',
  'auth/invalid-credential': 'E-posta veya şifre hatalı.',
  'auth/user-not-found': 'E-posta veya şifre hatalı.',
  'auth/wrong-password': 'E-posta veya şifre hatalı.',
  'auth/invalid-email': 'Geçerli bir e-posta adresi girin.',
  'auth/weak-password': 'Daha güçlü bir şifre seçin.',
  'auth/too-many-requests': 'Çok fazla deneme yapıldı. Biraz sonra tekrar deneyin.',
  'auth/network-request-failed': 'Firebase sunucusuna ulaşılamadı.',
  'auth/operation-not-allowed': 'Firebase projesinde e-posta/şifre girişi açık değil.',
  'permission-denied': 'Bu işlem için yetkiniz yok.',
  'unavailable': 'Firebase sunucusuna ulaşılamadı.'
}

export class FirebaseNotConfiguredError extends Error {
  constructor() {
    super('Firebase ayarları eksik. .env.example dosyasını .env adıyla kopyalayıp doldurun.')
  }
}

export function toFirebaseMessage(error: unknown): string {
  if (error instanceof FirebaseNotConfiguredError) return error.message
  if (typeof error === 'object' && error !== null && 'code' in error) {
    return MESSAGES[String(error.code)] ?? 'İşlem tamamlanamadı. Lütfen tekrar deneyin.'
  }
  return 'İşlem tamamlanamadı. Lütfen tekrar deneyin.'
}
