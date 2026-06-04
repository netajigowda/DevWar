import { useMemo } from 'react'
import { useAuthStore } from '@/features/auth/store/authStore'
import { getAccessToken, getSessionExpiry } from '@/lib/supabase'

/**
 * Read auth state from Zustand (synced by AuthProvider).
 */
export function useAuth() {
  const user = useAuthStore((s) => s.user)
  const session = useAuthStore((s) => s.session)
  const isInitialized = useAuthStore((s) => s.isInitialized)
  const isLoading = useAuthStore((s) => s.isLoading)
  const error = useAuthStore((s) => s.error)

  return useMemo(
    () => ({
      user,
      session,
      isAuthenticated: Boolean(user && session),
      isInitialized,
      isLoading: !isInitialized || isLoading,
      error,
      accessToken: getAccessToken(session),
      expiresAt: getSessionExpiry(session),
      email: user?.email ?? null,
      displayName:
        user?.user_metadata?.full_name ??
        user?.user_metadata?.name ??
        user?.email?.split('@')[0] ??
        null,
      avatarUrl: user?.user_metadata?.avatar_url ?? user?.user_metadata?.picture ?? null,
    }),
    [user, session, isInitialized, isLoading, error],
  )
}
