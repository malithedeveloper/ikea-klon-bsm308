import { addDoc, collection, deleteDoc, doc, getDocs, query, updateDoc, where } from 'firebase/firestore/lite'
import type { Address, AddressInput } from '~/types'

export function useAddresses() {
  const auth = useAuthStore()
  const addresses = useState<Address[]>('addresses', () => [])

  const load = async () => {
    const { db } = useFirebase()
    const snapshot = await getDocs(query(collection(db, 'addresses'), where('userId', '==', auth.uid)))
    addresses.value = snapshot.docs
      .map((entry) => ({ ...(entry.data() as Omit<Address, 'id'>), id: entry.id }))
      .sort((a, b) => a.title.localeCompare(b.title, 'tr'))
  }

  const save = async (input: AddressInput, id?: string): Promise<string> => {
    const { db } = useFirebase()
    let savedId = id
    if (savedId) await updateDoc(doc(db, 'addresses', savedId), { ...input })
    else savedId = (await addDoc(collection(db, 'addresses'), { ...input, userId: auth.uid })).id
    await load()
    return savedId
  }

  const remove = async (id: string) => {
    await deleteDoc(doc(useFirebase().db, 'addresses', id))
    addresses.value = addresses.value.filter((address) => address.id !== id)
  }

  return { addresses, load, save, remove }
}
