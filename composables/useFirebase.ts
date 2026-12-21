import type { FirebaseServices } from '~/plugins/firebase.client'

export function useFirebase(): FirebaseServices {
  const { $firebase } = useNuxtApp()
  if (!$firebase) throw new FirebaseNotConfiguredError()
  return $firebase
}
