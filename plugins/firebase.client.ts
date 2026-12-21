import { initializeApp } from 'firebase/app'
import { connectAuthEmulator, getAuth, type Auth } from 'firebase/auth'
// Canli dinleme kullanilmadigi icin Firestore'un cok daha kucuk "lite" surumu yeterli.
import { connectFirestoreEmulator, getFirestore, type Firestore } from 'firebase/firestore/lite'

export interface FirebaseServices {
  auth: Auth
  db: Firestore
}

export default defineNuxtPlugin(() => {
  const { firebase, useFirebaseEmulator } = useRuntimeConfig().public

  // .env yoksa katalog calismaya devam eder, yalnizca uyelik islemleri uyari verir.
  if (!firebase.apiKey || !firebase.projectId) {
    return { provide: { firebase: null as FirebaseServices | null } }
  }

  const app = initializeApp({ ...firebase })
  const services: FirebaseServices = { auth: getAuth(app), db: getFirestore(app) }

  if (useFirebaseEmulator) {
    connectAuthEmulator(services.auth, 'http://127.0.0.1:9099', { disableWarnings: true })
    connectFirestoreEmulator(services.db, '127.0.0.1', 8080)
  }

  return { provide: { firebase: services as FirebaseServices | null } }
})
