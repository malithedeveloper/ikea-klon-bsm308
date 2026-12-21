import {
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut
} from 'firebase/auth'
import { doc, getDoc, setDoc } from 'firebase/firestore/lite'
import type { UserProfile } from '~/types'

export interface RegisterInput {
  firstName: string
  lastName: string
  email: string
  phone: string
  password: string
}

export type ProfileInput = Pick<UserProfile, 'firstName' | 'lastName' | 'phone'>

const createMemberNo = () => {
  const block = () => String(Math.floor(1000 + Math.random() * 9000))
  return `6275 9804 ${block()} ${block()}`
}

export const useAuthStore = defineStore('auth', () => {
  const uid = ref<string | null>(null)
  const profile = ref<UserProfile | null>(null)

  const isAuthenticated = computed(() => uid.value !== null)
  const displayName = computed(() => profile.value?.firstName || 'Üye')
  const fullName = computed(() =>
    profile.value ? `${profile.value.firstName} ${profile.value.lastName}`.trim() : ''
  )

  // Oturum degisimini useSession dinler ve buraya bildirir.
  const setUser = async (user: { uid: string; email: string | null } | null) => {
    if (!user) {
      uid.value = null
      profile.value = null
      return
    }
    uid.value = user.uid
    const snapshot = await getDoc(doc(useFirebase().db, 'users', user.uid))
    if (snapshot.exists()) {
      profile.value = snapshot.data() as UserProfile
    } else if (profile.value?.uid !== user.uid) {
      // Kayit sirasinda bu olay profil belgesinden once gelebilir; register() profili hemen yazar.
      profile.value = {
        uid: user.uid,
        firstName: '',
        lastName: '',
        email: user.email ?? '',
        phone: '',
        memberNo: '',
        createdAt: new Date().toISOString()
      }
    }
  }

  const login = async (email: string, password: string) => {
    await signInWithEmailAndPassword(useFirebase().auth, email.trim(), password)
  }

  const register = async (input: RegisterInput) => {
    const { auth, db } = useFirebase()
    const { user } = await createUserWithEmailAndPassword(auth, input.email.trim(), input.password)
    const created: UserProfile = {
      uid: user.uid,
      firstName: input.firstName.trim(),
      lastName: input.lastName.trim(),
      email: input.email.trim(),
      phone: input.phone.trim(),
      memberNo: createMemberNo(),
      createdAt: new Date().toISOString()
    }
    await setDoc(doc(db, 'users', user.uid), created)
    uid.value = user.uid
    profile.value = created
  }

  const updateProfile = async (input: ProfileInput) => {
    if (!profile.value) return
    const next: UserProfile = {
      ...profile.value,
      firstName: input.firstName.trim(),
      lastName: input.lastName.trim(),
      phone: input.phone.trim(),
      memberNo: profile.value.memberNo || createMemberNo()
    }
    await setDoc(doc(useFirebase().db, 'users', next.uid), next)
    profile.value = next
  }

  const resetPassword = async (email: string) => {
    await sendPasswordResetEmail(useFirebase().auth, email.trim())
  }

  const logout = async () => {
    await signOut(useFirebase().auth)
  }

  return {
    uid, profile, isAuthenticated, displayName, fullName,
    setUser, login, register, updateProfile, resetPassword, logout
  }
})
