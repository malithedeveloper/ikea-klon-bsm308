// Test kullanicisi, adres, siparis ve yorum ekler: npm run seed
// .env neyi gosteriyorsa oraya yazar (emulator veya gercek proje). Tekrar calistirmak zararsizdir.
import { deleteApp, initializeApp } from 'firebase/app'
import {
  connectAuthEmulator,
  createUserWithEmailAndPassword,
  getAuth,
  signInWithEmailAndPassword
} from 'firebase/auth'
import { connectFirestoreEmulator, doc, getDoc, getFirestore, setDoc, setLogLevel } from 'firebase/firestore/lite'
import { products } from '../server-api/lib/data'
import type { Address, CartItem, Order, Review, UserProfile } from '../types'
import { calculateTotals } from '../utils/pricing'

setLogLevel('silent')
const env = process.env
const app = initializeApp({
  apiKey: env.NUXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: env.NUXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: env.NUXT_PUBLIC_FIREBASE_PROJECT_ID,
  appId: env.NUXT_PUBLIC_FIREBASE_APP_ID
})
const auth = getAuth(app)
const db = getFirestore(app)
if (env.NUXT_PUBLIC_USE_FIREBASE_EMULATOR === 'true') {
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })
  connectFirestoreEmulator(db, '127.0.0.1', 8080)
}

// Yalnizca demo hesabi; gercek bir kisiye ait degildir.
const TEST_USER = { email: 'test@ikea-klon.dev', password: 'Test1234', firstName: 'Deniz', lastName: 'Test' }

const { user } = await createUserWithEmailAndPassword(auth, TEST_USER.email, TEST_USER.password).catch(
  (error: { code?: string }) => {
    if (error.code !== 'auth/email-already-in-use') throw error
    return signInWithEmailAndPassword(auth, TEST_USER.email, TEST_USER.password)
  }
)
const userId = user.uid
const now = new Date().toISOString()

const samples = products.filter((product) => product.stock > 1).slice(0, 2)

const items: CartItem[] = samples.map((product) => ({
  productId: product.id,
  slug: product.slug,
  series: product.series,
  name: product.name,
  subtitle: product.subtitle,
  price: product.price,
  originalPrice: product.originalPrice,
  image: product.images[0] ?? '',
  selectedColor: product.colors[0]?.name ?? 'Standart',
  quantity: 1,
  stock: product.stock
}))

const address: Omit<Address, 'id'> = {
  userId,
  title: 'Ev',
  fullName: `${TEST_USER.firstName} ${TEST_USER.lastName}`,
  phone: '532 000 00 00',
  city: 'İstanbul',
  district: 'Kadıköy',
  line: 'Örnek Mahallesi, Deneme Sokak No: 1 Daire: 2'
}
const { userId: _userId, ...orderAddress } = address

const profile: UserProfile = {
  uid: userId,
  firstName: TEST_USER.firstName,
  lastName: TEST_USER.lastName,
  email: TEST_USER.email,
  phone: address.phone,
  memberNo: '6275 9804 1234 5678',
  createdAt: now
}
const order: Omit<Order, 'id'> = {
  userId,
  code: 'TR-ORNEK1',
  createdAt: now,
  status: 'received',
  items,
  address: orderAddress,
  shippingMethod: 'standard',
  cardLastFour: '4242',
  installments: 1,
  totals: calculateTotals(items)
}

await setDoc(doc(db, 'users', userId), profile)
await setDoc(doc(db, 'addresses', `seed-${userId}`), address)
for (const product of samples) {
  const review: Omit<Review, 'id'> = {
    userId,
    productId: product.id,
    productName: product.name,
    authorName: TEST_USER.firstName,
    rating: 5,
    comment: 'Örnek yorum: kurulumu kolay, malzemesi sağlam.',
    createdAt: now
  }
  await setDoc(doc(db, 'reviews', `${product.id}_${userId}`), review)
}

// Kurallar siparisin degistirilmesine izin vermez; varsa yeniden yazilmaz.
const orderRef = doc(db, 'orders', `seed-${userId}`)
const existing = await getDoc(orderRef).catch(() => null)
if (!existing?.exists()) await setDoc(orderRef, order)

console.log(`Örnek veri hazır. Giriş: ${TEST_USER.email} / ${TEST_USER.password}`)
await deleteApp(app)
