import { Navigate, useLocation } from 'react-router-dom'
import { ROUTES } from '@/constants'
import { useAuth } from '@/features/auth/hooks'
import { AuthLoadingScreen } from '@/features/auth/components/AuthLoadingScreen'

/**
 * Blocks unauthenticated users and preserves intended destination.
 */
export function ProtectedRoute({ children, redirectTo = ROUTES.LOGIN }) {
  const { isAuthenticated, isInitialized } = useAuth()
  const location = useLocation()

  if (!isInitialized) {
    return <AuthLoadingScreen message="Verifying session…" />
  }

  if (!isAuthenticated) {
    return <Navigate to={redirectTo} state={{ from: location }} replace />
  }

  return children
}
