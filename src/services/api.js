import { useAuthStore } from '@/features/auth/store/authStore'

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? ''

/**
 * Attach Supabase JWT to API requests when a session exists.
 * @param {string} endpoint
 * @param {RequestInit} [options]
 */
export async function apiClient(endpoint, options = {}) {
  const token = useAuthStore.getState().getAccessToken()
  const url = `${API_BASE}${endpoint}`

  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  const response = await fetch(url, {
    ...options,
    headers,
  })

  if (!response.ok) {
    const error = new Error(`API error: ${response.status}`)
    error.status = response.status
    throw error
  }

  const contentType = response.headers.get('content-type')
  if (contentType?.includes('application/json')) {
    return response.json()
  }

  return response.text()
}
