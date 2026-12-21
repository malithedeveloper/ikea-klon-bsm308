import { onAuthStateChanged, type User } from 'firebase/auth'

let started: Promise<void> | null = null

// Oturumu bir kez baslatir: misafir verisini okur, Firebase kullanicisini store'lara baglar.
// SSR ciktisiyla uyumsuzluk olmasin diye app.vue bunu onMounted icinde cagirir; CSR sayfalarin
// middleware'leri ise sonucu beklemek icin once cagirabilir.
export function useSession() {
  const { $firebase } = useNuxtApp()
  const auth = useAuthStore()
  const cart = useCartStore()
  const favorites = useFavoritesStore()
  const ui = useUiStore()
  const toast = useToast()

  const applyUser = async (user: User | null) => {
    try {
      await auth.setUser(user)
      if (user) {
        await Promise.all([cart.connectAccount(user.uid), favorites.connectAccount(user.uid)])
      } else {
        cart.disconnectAccount()
        favorites.disconnectAccount()
      }
    } catch (error) {
      toast.error(toFirebaseMessage(error))
    }
  }

  const start = (): Promise<void> => {
    if (import.meta.server) return Promise.resolve()
    started ??= new Promise((resolve) => {
      ui.hydrate()
      cart.hydrateGuest()
      favorites.hydrateGuest()
      if (!$firebase) {
        resolve()
        return
      }
      const { runWithContext } = useNuxtApp()
      onAuthStateChanged($firebase.auth, async (user) => {
        await runWithContext(() => applyUser(user))
        resolve()
      })
    })
    return started
  }

  return { start }
}
