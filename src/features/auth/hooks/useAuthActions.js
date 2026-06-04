import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '@/constants'
import { useAuthStore } from '@/features/auth/store/authStore'
import {
  signInWithEmail,
  signUpWithEmail,
  signInWithGoogle,
  signOut as signOutService,
  mapAuthError,
} from '@/features/auth/services/authService'

export function useAuthActions() {
  const navigate = useNavigate()
  const setSession = useAuthStore((s) => s.setSession)
  const setLoading = useAuthStore((s) => s.setLoading)
  const setError = useAuthStore((s) => s.setError)
  const clearError = useAuthStore((s) => s.clearError)
  const clearAuth = useAuthStore((s) => s.clearAuth)

  const handleAuthResult = useCallback(
    ({ data, error }, { redirectTo = ROUTES.DASHBOARD } = {}) => {
      if (error) {
        setError(mapAuthError(error.message))
        return { success: false, error }
      }
      if (data?.session) {
        setSession(data.session)
        navigate(redirectTo, { replace: true })
        return { success: true }
      }
      if (data?.user && !data?.session) {
        return { success: true, needsEmailConfirmation: true }
      }
      return { success: true }
    },
    [setSession, setError, navigate],
  )

  const login = useCallback(
    async (email, password, options) => {
      clearError()
      setLoading(true)
      try {
        const result = await signInWithEmail(email, password)
        return handleAuthResult(result, options)
      } finally {
        setLoading(false)
      }
    },
    [clearError, setLoading, handleAuthResult],
  )

  const signup = useCallback(
    async (email, password, metadata, options) => {
      clearError()
      setLoading(true)
      try {
        const result = await signUpWithEmail(email, password, metadata)
        return handleAuthResult(result, options)
      } finally {
        setLoading(false)
      }
    },
    [clearError, setLoading, handleAuthResult],
  )

  const loginWithGoogle = useCallback(async () => {
    clearError()
    setLoading(true)
    try {
      const { error } = await signInWithGoogle()
      if (error) {
        setError(mapAuthError(error.message))
        return { success: false, error }
      }
      return { success: true }
    } finally {
      setLoading(false)
    }
  }, [clearError, setLoading, setError])

  const logout = useCallback(async () => {
    setLoading(true)
    try {
      await signOutService()
      clearAuth()
      navigate(ROUTES.LOGIN, { replace: true })
    } finally {
      setLoading(false)
    }
  }, [clearAuth, navigate, setLoading])

  return {
    login,
    signup,
    loginWithGoogle,
    logout,
    clearError,
  }
}
