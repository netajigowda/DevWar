/**
 * JWT / session helpers for API calls and auth checks.
 */

/** @param {import('@supabase/supabase-js').Session | null} session */
export function getAccessToken(session) {
  return session?.access_token ?? null
}

/** @param {import('@supabase/supabase-js').Session | null} session */
export function getRefreshToken(session) {
  return session?.refresh_token ?? null
}

/** @param {import('@supabase/supabase-js').Session | null} session */
export function isSessionExpired(session) {
  if (!session?.expires_at) return true
  return Date.now() / 1000 >= session.expires_at
}

/** @param {import('@supabase/supabase-js').Session | null} session */
export function getSessionExpiry(session) {
  if (!session?.expires_at) return null
  return new Date(session.expires_at * 1000)
}
