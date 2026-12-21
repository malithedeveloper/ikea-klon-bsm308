import type { NuxtError } from '#app'

// API 404 dondurdugunde sayfa da gercek 404 durum koduyla hata ekranini gosterir.
export function throwIfNotFound(error: NuxtError<unknown> | null | undefined, message: string): void {
  if (error?.statusCode === 404) {
    throw createError({ statusCode: 404, statusMessage: message, fatal: true })
  }
}
