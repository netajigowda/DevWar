import { supabase } from '@/lib/supabase'

const redirectUrl = () => `${window.location.origin}/auth/callback`

// Check if we should fallback to mock mode for local development
const isMockMode =
  !import.meta.env.VITE_SUPABASE_URL ||
  import.meta.env.VITE_SUPABASE_URL.includes('your-project') ||
  import.meta.env.VITE_SUPABASE_URL.includes('placeholder')

const MOCK_STORAGE_KEY = 'devbattle-mock-auth'

function getMockSession() {
  try {
    const data = localStorage.getItem(MOCK_STORAGE_KEY)
    return data ? JSON.parse(data) : null
  } catch (e) {
    return null
  }
}

function saveMockSession(session) {
  try {
    if (session) {
      localStorage.setItem(MOCK_STORAGE_KEY, JSON.stringify(session))
    } else {
      localStorage.removeItem(MOCK_STORAGE_KEY)
    }
  } catch (e) {
    // ignore
  }
}

// Active listeners for simulated auth changes
const listeners = new Set()

function notifyListeners(event, session) {
  listeners.forEach((cb) => {
    try {
      cb(event, session)
    } catch (e) {
      // ignore handler errors
    }
  })
}

export async function signInWithEmail(email, password) {
  if (isMockMode) {
    // Artificial delay for futuristic loading spinner experience
    await new Promise((resolve) => setTimeout(resolve, 800))
    const username = email.split('@')[0]
    const mockUser = {
      id: 'mock-user-uuid',
      email,
      user_metadata: {
        full_name: username.charAt(0).toUpperCase() + username.slice(1) + ' Coder',
        name: username.charAt(0).toUpperCase() + username.slice(1) + ' Coder',
        avatar_url: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop',
      },
    }
    const mockSession = {
      access_token: 'mock-jwt-token',
      expires_in: 3600,
      user: mockUser,
    }
    saveMockSession(mockSession)
    notifyListeners('SIGNED_IN', mockSession)
    return { data: { user: mockUser, session: mockSession }, error: null }
  }
  return supabase.auth.signInWithPassword({ email, password })
}

export async function signUpWithEmail(email, password, metadata = {}) {
  if (isMockMode) {
    await new Promise((resolve) => setTimeout(resolve, 800))
    const username = email.split('@')[0]
    const mockUser = {
      id: 'mock-user-uuid',
      email,
      user_metadata: {
        full_name: metadata.full_name || username.charAt(0).toUpperCase() + username.slice(1) + ' Coder',
        name: metadata.name || username.charAt(0).toUpperCase() + username.slice(1) + ' Coder',
        avatar_url: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop',
      },
    }
    const mockSession = {
      access_token: 'mock-jwt-token',
      expires_in: 3600,
      user: mockUser,
    }
    saveMockSession(mockSession)
    notifyListeners('SIGNED_IN', mockSession)
    return { data: { user: mockUser, session: mockSession }, error: null }
  }
  return supabase.auth.signUp({
    email,
    password,
    options: {
      data: metadata,
      emailRedirectTo: redirectUrl(),
    },
  })
}

export async function signInWithGoogle() {
  if (isMockMode) {
    await new Promise((resolve) => setTimeout(resolve, 300))
    const mockUser = {
      id: 'mock-user-uuid',
      email: 'cyber_gladiator@devbattle.com',
      user_metadata: {
        full_name: 'Cyber Gladiator',
        name: 'Cyber Gladiator',
        avatar_url: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop',
      },
    }
    const mockSession = {
      access_token: 'mock-jwt-token',
      expires_in: 3600,
      user: mockUser,
    }
    saveMockSession(mockSession)
    notifyListeners('SIGNED_IN', mockSession)
    return { error: null }
  }
  return supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: redirectUrl(),
      queryParams: {
        access_type: 'offline',
        prompt: 'consent',
      },
    },
  })
}

export async function signOut() {
  if (isMockMode) {
    saveMockSession(null)
    notifyListeners('SIGNED_OUT', null)
    return { error: null }
  }
  return supabase.auth.signOut()
}

export async function getSession() {
  if (isMockMode) {
    const mockSession = getMockSession()
    return { data: { session: mockSession }, error: null }
  }
  return supabase.auth.getSession()
}

export async function refreshSession() {
  if (isMockMode) {
    const mockSession = getMockSession()
    return { data: { session: mockSession }, error: null }
  }
  return supabase.auth.refreshSession()
}

export function onAuthStateChange(callback) {
  if (isMockMode) {
    listeners.add(callback)
    const mockSession = getMockSession()
    // Trigger initial notification immediately to sync store
    setTimeout(() => {
      callback(mockSession ? 'SIGNED_IN' : 'INITIAL_SESSION', mockSession)
    }, 10)
    return {
      data: {
        subscription: {
          unsubscribe: () => {
            listeners.delete(callback)
          },
        },
      },
    }
  }
  return supabase.auth.onAuthStateChange(callback)
}

export function mapAuthError(message) {
  const map = {
    'Invalid login credentials': 'Invalid email or password. Please try again.',
    'User already registered': 'An account with this email already exists.',
    'Email not confirmed': 'Please confirm your email before signing in.',
    'Password should be at least 6 characters':
      'Password must be at least 6 characters.',
  }
  return map[message] ?? message
}

