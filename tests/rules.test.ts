// Firestore guvenlik kurallari. Emulator kapaliysa atlanir: once "npm run emulators".
import { deleteApp, initializeApp, type FirebaseApp } from 'firebase/app'
import { connectAuthEmulator, getAuth, signInAnonymously } from 'firebase/auth'
import {
  connectFirestoreEmulator, deleteDoc, doc, getDoc, getFirestore, setDoc, setLogLevel, updateDoc, type Firestore
} from 'firebase/firestore/lite'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

// Reddedilen istekler beklenen sonuctur; SDK'nin hata gunlugu ciktiyi kalabaliklastirir.
setLogLevel('silent')

const emulatorReady = await fetch('http://127.0.0.1:8080').then((response) => response.ok).catch(() => false)

describe.skipIf(!emulatorReady)('firestore.rules', () => {
  const apps: FirebaseApp[] = []
  let alice: { uid: string; db: Firestore }
  let bob: { uid: string; db: Firestore }
  let guest: Firestore

  const connect = (name: string) => {
    const app = initializeApp({ apiKey: 'demo-key', projectId: 'demo-ikea-klon' }, name)
    apps.push(app)
    const db = getFirestore(app)
    connectFirestoreEmulator(db, '127.0.0.1', 8080)
    return { app, db }
  }
  const signIn = async (name: string) => {
    const { app, db } = connect(name)
    const auth = getAuth(app)
    connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })
    return { uid: (await signInAnonymously(auth)).user.uid, db }
  }

  beforeAll(async () => {
    ;[alice, bob] = await Promise.all([signIn('alice'), signIn('bob')])
    guest = connect('guest').db
  })
  afterAll(async () => {
    await Promise.all(apps.map((app) => deleteApp(app)))
  })

  const denied = { code: 'permission-denied' }
  const order = (userId: string) => ({ userId, status: 'received', items: [{ productId: 1 }] })
  const review = (userId: string, rating = 5) => ({ userId, productId: 1, rating, comment: 'Gayet sağlam bir ürün.' })

  it('sepet yalnızca sahibine açıktır', async () => {
    await setDoc(doc(alice.db, 'carts', alice.uid), { items: [] })
    await expect(getDoc(doc(bob.db, 'carts', alice.uid))).rejects.toMatchObject(denied)
    await expect(setDoc(doc(bob.db, 'carts', alice.uid), { items: [] })).rejects.toMatchObject(denied)
    await expect(getDoc(doc(guest, 'carts', alice.uid))).rejects.toMatchObject(denied)
  })

  it('sipariş başkası adına açılamaz, sonradan değiştirilemez', async () => {
    const id = `order-${alice.uid}`
    await expect(setDoc(doc(bob.db, 'orders', id), order(alice.uid))).rejects.toMatchObject(denied)
    await setDoc(doc(alice.db, 'orders', id), order(alice.uid))
    await expect(updateDoc(doc(alice.db, 'orders', id), { status: 'delivered' })).rejects.toMatchObject(denied)
    await expect(getDoc(doc(bob.db, 'orders', id))).rejects.toMatchObject(denied)
  })

  it('adres başkasına devredilemez', async () => {
    const id = `address-${alice.uid}`
    await setDoc(doc(alice.db, 'addresses', id), { userId: alice.uid })
    await expect(updateDoc(doc(alice.db, 'addresses', id), { userId: bob.uid })).rejects.toMatchObject(denied)
    await expect(deleteDoc(doc(bob.db, 'addresses', id))).rejects.toMatchObject(denied)
  })

  it('yorumu herkes okur, geçersiz puan ve sahte yazar reddedilir', async () => {
    const id = `1_${alice.uid}`
    await setDoc(doc(alice.db, 'reviews', id), review(alice.uid))
    expect((await getDoc(doc(guest, 'reviews', id))).exists()).toBe(true)
    await expect(setDoc(doc(alice.db, 'reviews', id), review(alice.uid, 6))).rejects.toMatchObject(denied)
    await expect(setDoc(doc(bob.db, 'reviews', id), review(bob.uid))).rejects.toMatchObject(denied)
  })
})
