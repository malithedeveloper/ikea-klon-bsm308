// Kargo ve odeme adimlari adres secilmeden acilamaz (or. sayfa yenilendiginde).
export default defineNuxtRouteMiddleware(() => {
  if (import.meta.server) return
  if (!useCheckout().address.value) return navigateTo('/odeme/adres')
})
