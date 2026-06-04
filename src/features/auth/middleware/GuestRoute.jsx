import { Navigate } from 'react-router-dom'
import { ROUTES } from '@/constants'
import { useAuth } from '@/features/auth/hooks'
import { AuthLoadingScreen } from '@/features/auth/components/AuthLoadingScreen'

/**
 * Redirects authenticated users away from login/signup.
 */
export function GuestRoute({ children, redirectTo = ROUTES.DASHBOARD }) {
  const { isAuthenticated, isInitialized } = useAuth()

  if (!isInitialized) {
    return <AuthLoadingScreen message="Loading…" />
  }

  if (isAuthenticated) {
    return <Navigate to={redirectTo} replace />
  }

  return children
}
