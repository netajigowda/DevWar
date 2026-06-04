import { createContext, useCallback, useReducer, useEffect } from 'react'
import { useSocket } from '../../../contexts/SocketContext'
import { SocketEvents } from '../../../constants/socketEvents'

/**
 * RankingsContext
 * 
 * Manages ranking and leaderboard state
 * Provides:
 * - Global leaderboard data
 * - Tier-specific leaderboards
 * - Player rankings and statistics
 * - Leaderboard filtering and sorting
 */

export const RankingsContext = createContext()

const initialState = {
  globalLeaderboard: null,
  tierLeaderboard: null,
  topPlayers: null,
  playerRank: null,
  leaderboardStats: null,
  tierDistribution: null,
  nearbyPlayers: null,
  selectedTier: null,
  filters: {
    tier: null,
    minMatches: 0,
    sortBy: 'elo',
    limit: 50,
    offset: 0,
  },
  loading: false,
  error: null,
  lastUpdated: null,
}

function rankingsReducer(state, action) {
  switch (action.type) {
    case 'SET_GLOBAL_LEADERBOARD':
      return {
        ...state,
        globalLeaderboard: action.payload,
        lastUpdated: Date.now(),
      }

    case 'SET_TIER_LEADERBOARD':
      return {
        ...state,
        tierLeaderboard: action.payload,
        selectedTier: action.tier,
        lastUpdated: Date.now(),
      }

    case 'SET_TOP_PLAYERS':
      return {
        ...state,
        topPlayers: action.payload,
      }

    case 'SET_PLAYER_RANK':
      return {
        ...state,
        playerRank: action.payload,
      }

    case 'SET_LEADERBOARD_STATS':
      return {
        ...state,
        leaderboardStats: action.payload,
      }

    case 'SET_TIER_DISTRIBUTION':
      return {
        ...state,
        tierDistribution: action.payload,
      }

    case 'SET_NEARBY_PLAYERS':
      return {
        ...state,
        nearbyPlayers: action.payload,
      }

    case 'SET_FILTERS':
      return {
        ...state,
        filters: { ...state.filters, ...action.payload },
      }

    case 'SET_LOADING':
      return {
        ...state,
        loading: action.payload,
      }

    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload,
      }

    case 'RESET':
      return initialState

    default:
      return state
  }
}

/**
 * RankingsProvider Component
 */
export function RankingsProvider({ children }) {
  const [state, dispatch] = useReducer(rankingsReducer, initialState)
  const { on, emit, isConnected } = useSocket()

  /**
   * Get global leaderboard
   */
  const getGlobalLeaderboard = useCallback(
    (limit = 50, offset = 0) => {
      if (!isConnected) return

      dispatch({ type: 'SET_LOADING', payload: true })
      dispatch({ type: 'SET_ERROR', payload: null })

      emit(
        SocketEvents.LEADERBOARD.GET_GLOBAL,
        { limit, offset, onlyRanked: true },
        (response) => {
          dispatch({ type: 'SET_LOADING', payload: false })

          if (response.success) {
            dispatch({ type: 'SET_GLOBAL_LEADERBOARD', payload: response.data })
          } else {
            dispatch({ type: 'SET_ERROR', payload: response.error })
          }
        }
      )
    },
    [emit, isConnected]
  )

  /**
   * Get tier-specific leaderboard
   */
  const getTierLeaderboard = useCallback(
    (tier, limit = 50, offset = 0) => {
      if (!isConnected) return

      dispatch({ type: 'SET_LOADING', payload: true })

      emit(
        SocketEvents.LEADERBOARD.GET_TIER,
        { tier, limit, offset, onlyRanked: true },
        (response) => {
          dispatch({ type: 'SET_LOADING', payload: false })

          if (response.success) {
            dispatch({
              type: 'SET_TIER_LEADERBOARD',
              payload: response.data,
              tier,
            })
          } else {
            dispatch({ type: 'SET_ERROR', payload: response.error })
          }
        }
      )
    },
    [emit, isConnected]
  )

  /**
   * Get top players
   */
  const getTopPlayers = useCallback(
    (limit = 50) => {
      if (!isConnected) return

      emit(SocketEvents.LEADERBOARD.GET_TOP_PLAYERS, { limit }, (response) => {
        if (response.success) {
          dispatch({ type: 'SET_TOP_PLAYERS', payload: response.data })
        }
      })
    },
    [emit, isConnected]
  )

  /**
   * Get player rank information
   */
  const getPlayerRank = useCallback(
    (userId) => {
      if (!isConnected) return

      emit(SocketEvents.LEADERBOARD.GET_PLAYER_RANK, { userId }, (response) => {
        if (response.success) {
          dispatch({ type: 'SET_PLAYER_RANK', payload: response.data })
        } else {
          dispatch({ type: 'SET_ERROR', payload: response.error })
        }
      })
    },
    [emit, isConnected]
  )

  /**
   * Get leaderboard statistics
   */
  const getLeaderboardStats = useCallback(() => {
    if (!isConnected) return

    emit(SocketEvents.LEADERBOARD.GET_STATS, (response) => {
      if (response.success) {
        dispatch({ type: 'SET_LEADERBOARD_STATS', payload: response.data })
      }
    })
  }, [emit, isConnected])

  /**
   * Get nearby players
   */
  const getNearbyPlayers = useCallback(
    (userId, range = 5) => {
      if (!isConnected) return

      emit(
        SocketEvents.LEADERBOARD.GET_NEAR_RANK,
        { userId, range },
        (response) => {
          if (response.success) {
            dispatch({ type: 'SET_NEARBY_PLAYERS', payload: response.data })
          }
        }
      )
    },
    [emit, isConnected]
  )

  /**
   * Get tier distribution
   */
  const getTierDistribution = useCallback(() => {
    if (!isConnected) return

    emit(SocketEvents.LEADERBOARD.GET_TIER_DISTRIBUTION, (response) => {
      if (response.success) {
        dispatch({ type: 'SET_TIER_DISTRIBUTION', payload: response.data })
      }
    })
  }, [emit, isConnected])

  /**
   * Get filtered leaderboard
   */
  const getFilteredLeaderboard = useCallback(
    (filters) => {
      if (!isConnected) return

      dispatch({ type: 'SET_LOADING', payload: true })

      const mergedFilters = { ...state.filters, ...filters }
      dispatch({ type: 'SET_FILTERS', payload: filters })

      emit(SocketEvents.LEADERBOARD.GET_FILTERED, mergedFilters, (response) => {
        dispatch({ type: 'SET_LOADING', payload: false })

        if (response.success) {
          dispatch({ type: 'SET_GLOBAL_LEADERBOARD', payload: response.data })
        } else {
          dispatch({ type: 'SET_ERROR', payload: response.error })
        }
      })
    },
    [emit, isConnected, state.filters]
  )

  /**
   * Update filters
   */
  const updateFilters = useCallback((filters) => {
    dispatch({ type: 'SET_FILTERS', payload: filters })
  }, [])

  /**
   * Reset state
   */
  const reset = useCallback(() => {
    dispatch({ type: 'RESET' })
  }, [])

  const value = {
    state,
    actions: {
      getGlobalLeaderboard,
      getTierLeaderboard,
      getTopPlayers,
      getPlayerRank,
      getLeaderboardStats,
      getNearbyPlayers,
      getTierDistribution,
      getFilteredLeaderboard,
      updateFilters,
      reset,
    },
  }

  return (
    <RankingsContext.Provider value={value}>{children}</RankingsContext.Provider>
  )
}
