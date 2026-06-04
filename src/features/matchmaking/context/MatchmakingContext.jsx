import { createContext, useCallback, useReducer, useEffect } from 'react'
import { useSocket } from '../../../contexts/SocketContext'
import { SocketEvents } from '../../../constants/socketEvents'

/**
 * MatchmakingContext
 * 
 * Manages the state and operations for the matchmaking system
 * Provides:
 * - Queue status and player counts
 * - Match notifications
 * - Queue statistics
 * - Online player tracking
 */

export const MatchmakingContext = createContext()

const initialState = {
  isQueued: false,
  matchFound: null,
  queueStatus: null,
  onlinePlayerCount: 0,
  queueStats: null,
  queueInfo: null,
  error: null,
  loading: false,
  waitTime: 0,
  matchmakingMode: 'skill-based', // 'skill-based' or 'random'
  queuedAt: null,
}

function matchmakingReducer(state, action) {
  switch (action.type) {
    case 'SET_QUEUED':
      return {
        ...state,
        isQueued: action.payload,
        queuedAt: action.payload ? Date.now() : null,
      }

    case 'SET_MATCH_FOUND':
      return {
        ...state,
        matchFound: action.payload,
        isQueued: false,
      }

    case 'SET_QUEUE_STATUS':
      return {
        ...state,
        queueStatus: action.payload,
      }

    case 'SET_QUEUE_STATS':
      return {
        ...state,
        queueStats: action.payload,
      }

    case 'SET_ONLINE_COUNT':
      return {
        ...state,
        onlinePlayerCount: action.payload,
      }

    case 'SET_QUEUE_INFO':
      return {
        ...state,
        queueInfo: action.payload,
      }

    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload,
      }

    case 'SET_LOADING':
      return {
        ...state,
        loading: action.payload,
      }

    case 'SET_MATCHMAKING_MODE':
      return {
        ...state,
        matchmakingMode: action.payload,
      }

    case 'RESET':
      return initialState

    default:
      return state
  }
}

/**
 * MatchmakingProvider Component
 */
export function MatchmakingProvider({ children }) {
  const [state, dispatch] = useReducer(matchmakingReducer, initialState)
  const { on, emit, isConnected } = useSocket()

  // Listen for queue success
  useEffect(() => {
    if (!isConnected) return

    const unsubscribeQueueSuccess = on(SocketEvents.MATCHMAKING.QUEUE_SUCCESS, (data) => {
      dispatch({ type: 'SET_QUEUED', payload: true })
      dispatch({ type: 'SET_QUEUE_STATUS', payload: data })
      dispatch({ type: 'SET_ERROR', payload: null })
    })

    return unsubscribeQueueSuccess
  }, [isConnected, on])

  // Listen for match found
  useEffect(() => {
    if (!isConnected) return

    const unsubscribeMatchFound = on(SocketEvents.MATCHMAKING.MATCH_FOUND, (data) => {
      dispatch({ type: 'SET_MATCH_FOUND', payload: data })
      dispatch({ type: 'SET_QUEUED', payload: false })
      dispatch({ type: 'SET_ERROR', payload: null })
    })

    return unsubscribeMatchFound
  }, [isConnected, on])

  // Listen for match cancelled
  useEffect(() => {
    if (!isConnected) return

    const unsubscribeMatchCancelled = on(SocketEvents.MATCHMAKING.MATCH_CANCELLED, (data) => {
      dispatch({ type: 'SET_QUEUED', payload: false })
      dispatch({ type: 'SET_MATCH_FOUND', payload: null })
      dispatch({ type: 'SET_ERROR', payload: data.error || 'Match cancelled' })
    })

    return unsubscribeMatchCancelled
  }, [isConnected, on])

  // Listen for queue stats updates
  useEffect(() => {
    if (!isConnected) return

    const unsubscribeQueueStats = on(SocketEvents.MATCHMAKING.QUEUE_STATS, (stats) => {
      dispatch({ type: 'SET_QUEUE_STATS', payload: stats })
      dispatch({ type: 'SET_ONLINE_COUNT', payload: stats.onlinePlayerCount })
    })

    return unsubscribeQueueStats
  }, [isConnected, on])

  /**
   * Join matchmaking queue
   */
  const joinQueue = useCallback(
    (config) => {
      if (!isConnected) {
        dispatch({ type: 'SET_ERROR', payload: 'Not connected to server' })
        return
      }

      dispatch({ type: 'SET_LOADING', payload: true })
      dispatch({ type: 'SET_ERROR', payload: null })
      dispatch({ type: 'SET_MATCHMAKING_MODE', payload: config.matchmakingMode || 'skill-based' })

      emit(SocketEvents.MATCHMAKING.QUEUE, config, (response) => {
        dispatch({ type: 'SET_LOADING', payload: false })

        if (!response.success) {
          dispatch({ type: 'SET_ERROR', payload: response.error || 'Failed to join queue' })
        }
      })
    },
    [emit, isConnected]
  )

  /**
   * Leave matchmaking queue
   */
  const leaveQueue = useCallback(() => {
    if (!isConnected) return

    emit(SocketEvents.MATCHMAKING.DEQUEUE, {}, (response) => {
      if (response.success) {
        dispatch({ type: 'SET_QUEUED', payload: false })
        dispatch({ type: 'SET_MATCH_FOUND', payload: null })
      }
    })
  }, [emit, isConnected])

  /**
   * Cancel matchmaking
   */
  const cancelMatchmaking = useCallback(() => {
    if (!isConnected) return

    emit(SocketEvents.MATCHMAKING.CANCEL, {}, (response) => {
      if (response.success) {
        dispatch({ type: 'SET_QUEUED', payload: false })
        dispatch({ type: 'SET_MATCH_FOUND', payload: null })
      }
    })
  }, [emit, isConnected])

  /**
   * Acknowledge match and proceed to battle
   */
  const acknowledgeMatch = useCallback(
    (roomId) => {
      if (!isConnected) return

      emit(SocketEvents.MATCHMAKING.ACK, { roomId }, (response) => {
        if (!response.success) {
          dispatch({ type: 'SET_ERROR', payload: response.error || 'Failed to acknowledge match' })
        }
      })
    },
    [emit, isConnected]
  )

  /**
   * Get current queue statistics
   */
  const getQueueStats = useCallback(() => {
    if (!isConnected) return

    emit(SocketEvents.MATCHMAKING.GET_STATS, (response) => {
      if (response.success) {
        dispatch({ type: 'SET_QUEUE_STATS', payload: response.stats })
      }
    })
  }, [emit, isConnected])

  /**
   * Get online player count
   */
  const getOnlinePlayerCount = useCallback(() => {
    if (!isConnected) return

    emit(SocketEvents.MATCHMAKING.GET_ONLINE_COUNT, (response) => {
      if (response.success) {
        dispatch({ type: 'SET_ONLINE_COUNT', payload: response.count })
      }
    })
  }, [emit, isConnected])

  /**
   * Get detailed queue information
   */
  const getQueueInfo = useCallback(() => {
    if (!isConnected) return

    emit(SocketEvents.MATCHMAKING.GET_QUEUE_INFO, (response) => {
      if (response.success) {
        dispatch({ type: 'SET_QUEUE_INFO', payload: response.info })
      }
    })
  }, [emit, isConnected])

  /**
   * Reset matchmaking state
   */
  const resetMatch = useCallback(() => {
    dispatch({ type: 'RESET' })
  }, [])

  /**
   * Calculate wait time
   */
  const waitTime = state.queuedAt ? Math.floor((Date.now() - state.queuedAt) / 1000) : 0

  const value = {
    state: {
      ...state,
      waitTime,
    },
    actions: {
      joinQueue,
      leaveQueue,
      cancelMatchmaking,
      acknowledgeMatch,
      getQueueStats,
      getOnlinePlayerCount,
      getQueueInfo,
      resetMatch,
    },
  }

  return (
    <MatchmakingContext.Provider value={value}>{children}</MatchmakingContext.Provider>
  )
}
