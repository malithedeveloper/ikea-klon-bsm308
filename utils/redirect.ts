// Yalnizca site ici yollara izin verir; "//kotu.site" ve "/\kotu.site" dis adres sayilir.
export function safeRedirect(raw: unknown, fallback = '/'): string {
  return typeof raw === 'string' && /^\/(?![/\\])/.test(raw) ? raw : fallback
}
