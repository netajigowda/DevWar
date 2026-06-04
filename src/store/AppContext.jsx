import { useMemo, useReducer, useEffect } from 'react'
import { AppContext } from './context'

const THEME_PALETTES = {
  dark: {
    '--color-neon-cyan': '#00f0ff',
    '--color-neon-purple': '#a855f7',
    '--color-neon-pink': '#f472b6',
    '--color-neon-green': '#34d399',
    '--color-void-900': '#070910',
    '--color-void-950': '#030408',
    '--color-surface': '#070910',
    '--color-border-subtle': 'rgba(86, 94, 130, 0.32)',
  },
  synth: {
    '--color-neon-cyan': '#7dd3fc',
    '--color-neon-purple': '#e879f9',
    '--color-neon-pink': '#fb7185',
    '--color-neon-green': '#34d399',
    '--color-void-900': '#17092f',
    '--color-void-950': '#090516',
    '--color-surface': '#0d0527',
    '--color-border-subtle': 'rgba(152, 80, 255, 0.22)',
  },
  forest: {
    '--color-neon-cyan': '#22c55e',
    '--color-neon-purple': '#38bdf8',
    '--color-neon-pink': '#a3e635',
    '--color-neon-green': '#86efac',
    '--color-void-900': '#041f13',
    '--color-void-950': '#02110a',
    '--color-surface': '#021a10',
    '--color-border-subtle': 'rgba(34, 197, 94, 0.24)',
  },
}

const initialState = {
  sidebarOpen: false,
  theme: 'dark',
  presence: 'online',
  premiumVisuals: true,
  notifications: [],
}

function appReducer(state, action) {
  switch (action.type) {
    case 'TOGGLE_SIDEBAR':
      return { ...state, sidebarOpen: !state.sidebarOpen }
    case 'SET_SIDEBAR':
      return { ...state, sidebarOpen: action.payload }
    case 'SET_THEME':
      return { ...state, theme: action.payload }
    case 'SET_PRESENCE':
      return { ...state, presence: action.payload }
    case 'TOGGLE_PREMIUM_VISUALS':
      return { ...state, premiumVisuals: !state.premiumVisuals }
    case 'ADD_NOTIFICATION':
      return { ...state, notifications: [...state.notifications, action.payload] }
    case 'REMOVE_NOTIFICATION':
      return {
        ...state,
        notifications: state.notifications.filter((notification) => notification.id !== action.payload),
      }
    default:
      return state
  }
}

function applyTheme(theme) {
  const root = document.documentElement
  const palette = THEME_PALETTES[theme] || THEME_PALETTES.dark

  Object.entries(palette).forEach(([key, value]) => {
    root.style.setProperty(key, value)
  })
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  useEffect(() => {
    const storedTheme = window.localStorage.getItem('devbattle-theme')
    if (storedTheme) {
      dispatch({ type: 'SET_THEME', payload: storedTheme })
    }
  }, [])

  useEffect(() => {
    applyTheme(state.theme)
    window.localStorage.setItem('devbattle-theme', state.theme)
  }, [state.theme])

  const notify = (message, variant = 'info', duration = 3200) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
    dispatch({ type: 'ADD_NOTIFICATION', payload: { id, message, variant } })

    window.setTimeout(() => {
      dispatch({ type: 'REMOVE_NOTIFICATION', payload: id })
    }, duration)
  }

  const value = useMemo(
    () => ({
      state,
      dispatch,
      toggleSidebar: () => dispatch({ type: 'TOGGLE_SIDEBAR' }),
      setSidebarOpen: (open) => dispatch({ type: 'SET_SIDEBAR', payload: open }),
      setTheme: (theme) => {
        dispatch({ type: 'SET_THEME', payload: theme })
        notify(`Theme updated to ${theme.toUpperCase()}`, 'success')
      },
      setPresence: (presence) => dispatch({ type: 'SET_PRESENCE', payload: presence }),
      togglePremiumVisuals: () => dispatch({ type: 'TOGGLE_PREMIUM_VISUALS' }),
      notify,
      dismissNotification: (id) => dispatch({ type: 'REMOVE_NOTIFICATION', payload: id }),
    }),
    [state],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
