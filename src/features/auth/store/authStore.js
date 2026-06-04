import { create } from 'zustand'
import { devtools } from 'zustand/middleware'

/**
 * @typedef {import('@supabase/supabase-js').User | null} User
 * @typedef {import('@supabase/supabase-js').Session | null} Session
 */

/** @type {import('zustand').UseBoundStore<import('zustand').StoreApi<AuthState>>} */
export const useAuthStore = create(
  devtools(
    (set, get) => ({
      user: null,
      session: null,
      isInitialized: false,
      isLoading: false,
      error: null,

      setSession: (session) =>
        set(
          {
            session,
            user: session?.user ?? null,
            error: null,
          },
          false,
          'auth/setSession',
        ),

      setInitialized: (isInitialized) =>
        set({ isInitialized }, false, 'auth/setInitialized'),

      setLoading: (isLoading) => set({ isLoading }, false, 'auth/setLoading'),

      setError: (error) =>
        set(
          { error: typeof error === 'string' ? error : (error?.message ?? 'Unknown error') },
          false,
          'auth/setError',
        ),

      clearError: () => set({ error: null }, false, 'auth/clearError'),

      clearAuth: () =>
        set(
          { user: null, session: null, error: null },
          false,
          'auth/clearAuth',
        ),

      getAccessToken: () => get().session?.access_token ?? null,
    }),
    { name: 'devbattle-auth' },
  ),
)
