export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return
  const auth = useAuthStore()
  await useSession().start()
  if (auth.isAuthenticated) return navigateTo(safeRedirect(to.query.redirect, '/hesabim'))
})
