// Gizli pencere veya dolu kota gibi durumlarda localStorage hata firlatir; uygulama bellekte devam eder.
export function readStorage(key: string): unknown {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null')
  } catch {
    return null
  }
}

export function writeStorage(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Kalici kayit yapilamadi, veri yalnizca bu oturumda durur.
  }
}
