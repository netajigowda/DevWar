import { useEffect } from 'react'
import { useAuthStore } from '@/features/auth/store/authStore'
import { getSession, onAuthStateChange } from '@/features/auth/services/authService'

/**
 * Hydrates Zustand from Supabase session and keeps JWT in sync.
 * Mount once at app root for persistent authentication.
 */
export function AuthProvider({ children }) {
  const setSession = useAuthStore((s) => s.setSession)
  const setInitialized = useAuthStore((s) => s.setInitialized)
  const clearAuth = useAuthStore((s) => s.clearAuth)

  useEffect(() => {
    let mounted = true

    const init = async () => {
      const { data } = await getSession()
      if (mounted) {
        setSession(data.session)
        setInitialized(true)
      }
    }

    init()

    const {
      data: { subscription },
    } = onAuthStateChange((_event, session) => {
      if (!mounted) return
      if (session) {
        setSession(session)
      } else {
        clearAuth()
      }
      setInitialized(true)
    })

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [setSession, setInitialized, clearAuth])

  return children
}
