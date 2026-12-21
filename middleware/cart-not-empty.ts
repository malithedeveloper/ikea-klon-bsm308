export default defineNuxtRouteMiddleware(async () => {
  if (import.meta.server) return
  const cart = useCartStore()
  await useSession().start()
  if (cart.isEmpty) return navigateTo('/sepet')
})
