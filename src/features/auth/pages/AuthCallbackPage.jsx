import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '@/constants'
import { useAuthStore } from '@/features/auth/store/authStore'
import { getSession } from '@/features/auth/services/authService'
import { AuthLoadingScreen } from '@/features/auth/components/AuthLoadingScreen'

/**
 * OAuth redirect handler — exchanges code for session via Supabase client.
 */
export function AuthCallbackPage() {
  const navigate = useNavigate()
  const setSession = useAuthStore((s) => s.setSession)
  const setError = useAuthStore((s) => s.setError)

  useEffect(() => {
    let mounted = true

    const finish = async () => {
      const { data, error } = await getSession()

      if (!mounted) return

      if (error) {
        setError(error.message)
        navigate(ROUTES.LOGIN, { replace: true })
        return
      }

      if (data.session) {
        setSession(data.session)
        navigate(ROUTES.DASHBOARD, { replace: true })
      } else {
        navigate(ROUTES.LOGIN, { replace: true })
      }
    }

    finish()
    return () => {
      mounted = false
    }
  }, [navigate, setSession, setError])

  return <AuthLoadingScreen message="Completing sign in…" />
}
