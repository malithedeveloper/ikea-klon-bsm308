import { collection, deleteDoc, doc, getDocs, query, setDoc, where } from 'firebase/firestore/lite'
import type { Review, ReviewInput } from '~/types'

export function useReviews() {
  const auth = useAuthStore()

  const fetchWhere = async (field: 'productId' | 'userId', value: number | string): Promise<Review[]> => {
    const { db } = useFirebase()
    const snapshot = await getDocs(query(collection(db, 'reviews'), where(field, '==', value)))
    return snapshot.docs
      .map((entry) => ({ ...(entry.data() as Omit<Review, 'id'>), id: entry.id }))
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  }

  const listForProduct = (productId: number) => fetchWhere('productId', productId)
  const listMine = () => fetchWhere('userId', auth.uid ?? '')

  // Kimlik urun + kullanicidan olusur; ikinci yorum yeni kayit acmaz, eskisini gunceller.
  const save = async (input: ReviewInput) => {
    if (!auth.uid) throw new Error('Yorum için oturum gerekir.')
    const review: Omit<Review, 'id'> = {
      ...input,
      comment: input.comment.trim(),
      userId: auth.uid,
      authorName: auth.displayName,
      createdAt: new Date().toISOString()
    }
    await setDoc(doc(useFirebase().db, 'reviews', `${input.productId}_${auth.uid}`), review)
  }

  const remove = (id: string) => deleteDoc(doc(useFirebase().db, 'reviews', id))

  return { listForProduct, listMine, save, remove }
}
