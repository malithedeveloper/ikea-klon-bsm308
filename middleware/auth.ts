export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return
  const auth = useAuthStore()
  await useSession().start()
  if (!auth.isAuthenticated) return navigateTo({ path: '/giris', query: { redirect: to.fullPath } })
})
