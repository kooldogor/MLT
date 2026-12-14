import { createContext, useContext, useEffect, useState } from 'react'
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth'
import { auth, googleProvider } from '../firebase.js'
import { ensureUserDoc, isSuperAdminEmail, watchUser } from '../services/users.js'

const AuthContext = createContext(null)

// users/{uid}를 실시간 구독한다 — 관리자가 교사 권한을 승인하면 대기 화면이 새로고침 없이 넘어간다.
export function AuthProvider({ children }) {
  const [state, setState] = useState({ user: null, role: null, userInfo: null, loading: true })

  useEffect(() => {
    let unsubUser = null
    const unsubAuth = onAuthStateChanged(auth, async (user) => {
      unsubUser?.()
      unsubUser = null
      if (!user) return setState({ user: null, role: null, userInfo: null, loading: false })
      try {
        await ensureUserDoc(user)
      } catch (e) {
        console.error('사용자 문서 생성 실패', e)
      }
      unsubUser = watchUser(user.uid, (info) => {
        const verifiedAdmin = isSuperAdminEmail(user.email) && Boolean(user.emailVerified)
        const role = verifiedAdmin ? 'super_admin' : info?.role || 'student'
        setState({ user, role, userInfo: info, loading: false })
      })
    })
    return () => {
      unsubAuth()
      unsubUser?.()
    }
  }, [])

  const signInWithGoogle = () => signInWithPopup(auth, googleProvider)
  const signIn = (email, password) => signInWithEmailAndPassword(auth, email.trim(), password)

  const signUp = async (email, password, name = '') => {
    const trimmedName = name.trim()
    const cred = await createUserWithEmailAndPassword(auth, email.trim(), password)
    if (trimmedName) {
      await updateProfile(cred.user, { displayName: trimmedName })
    }
    try {
      await ensureUserDoc(cred.user, trimmedName)
    } catch (e) {
      console.error('사용자 문서 갱신 실패', e)
    }
    sendEmailVerification(cred.user).catch(() => {})
    return cred
  }

  const resetPassword = (email) => sendPasswordResetEmail(auth, email.trim())

  const resendVerification = async () => {
    if (!auth.currentUser) return
    await sendEmailVerification(auth.currentUser)
  }

  const refreshUser = async () => {
    if (!auth.currentUser) return false
    await auth.currentUser.reload()
    await auth.currentUser.getIdToken(true)
    const refreshed = auth.currentUser
    await ensureUserDoc(refreshed)
    const verifiedAdmin = isSuperAdminEmail(refreshed.email) && Boolean(refreshed.emailVerified)
    setState((prev) => ({
      ...prev,
      user: refreshed,
      role: verifiedAdmin ? 'super_admin' : prev.userInfo?.role || 'student',
    }))
    return Boolean(refreshed.emailVerified)
  }

  const needsAdminVerification = Boolean(state.user && isSuperAdminEmail(state.user.email) && !state.user.emailVerified)

  const value = {
    ...state,
    isAdmin: state.role === 'super_admin',
    isTeacher: state.role === 'teacher' || state.role === 'super_admin',
    needsAdminVerification,
    signInWithGoogle,
    signIn,
    signUp,
    resetPassword,
    resendVerification,
    refreshUser,
    logout: () => signOut(auth),
  }
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}
