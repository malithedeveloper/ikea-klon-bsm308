import { addDoc, collection, doc, getDoc, getDocs, query, where } from 'firebase/firestore/lite'
import type { Order, OrderInput } from '~/types'

const createOrderCode = () => `TR-${Date.now().toString(36).toUpperCase()}`

export function useOrders() {
  const auth = useAuthStore()

  const list = async (): Promise<Order[]> => {
    const { db } = useFirebase()
    const snapshot = await getDocs(query(collection(db, 'orders'), where('userId', '==', auth.uid)))
    return snapshot.docs
      .map((entry) => ({ ...(entry.data() as Omit<Order, 'id'>), id: entry.id }))
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  }

  const get = async (id: string): Promise<Order | null> => {
    const snapshot = await getDoc(doc(useFirebase().db, 'orders', id))
    return snapshot.exists() ? { ...(snapshot.data() as Omit<Order, 'id'>), id: snapshot.id } : null
  }

  const create = async (input: OrderInput): Promise<string> => {
    if (!auth.uid) throw new Error('Sipariş için oturum gerekir.')
    const order: Omit<Order, 'id'> = {
      ...input,
      userId: auth.uid,
      code: createOrderCode(),
      status: 'received',
      createdAt: new Date().toISOString()
    }
    return (await addDoc(collection(useFirebase().db, 'orders'), order)).id
  }

  return { list, get, create }
}
