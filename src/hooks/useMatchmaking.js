import { useState, useCallback, useEffect } from 'react'
import { useSocket } from '../contexts/SocketContext'
import { SocketEvents } from '../constants/socketEvents'

/**
 * Matchmaking Hook
 * 
 * Handles matchmaking queue operations
 * Provides queue status and match notifications
 */

export function useMatchmaking() {
  const { on, emit, isConnected } = useSocket()
  const [isQueued, setIsQueued] = useState(false)
  const [queueStatus, setQueueStatus] = useState(null)
  const [matchFound, setMatchFound] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!isConnected) return

    // Listen for queue success
    const unsubscribeQueueSuccess = on(SocketEvents.MATCHMAKING.QUEUE_SUCCESS, (data) => {
      setIsQueued(true)
      setQueueStatus(data)
      setError(null)
    })

    // Listen for match found
    const unsubscribeMatchFound = on(SocketEvents.MATCHMAKING.MATCH_FOUND, (data) => {
      setMatchFound(data)
      setIsQueued(false)
      setError(null)
    })

    // Listen for match cancelled
    const unsubscribeMatchCancelled = on(SocketEvents.MATCHMAKING.MATCH_CANCELLED, (data) => {
      setIsQueued(false)
      setMatchFound(null)
      setError(data.error || 'Match cancelled')
    })

    return () => {
      unsubscribeQueueSuccess()
      unsubscribeMatchFound()
      unsubscribeMatchCancelled()
    }
  }, [isConnected, on])

  /**
   * Join matchmaking queue
   */
  const joinQueue = useCallback((config) => {
    setError(null)
    emit(SocketEvents.MATCHMAKING.QUEUE, config, (response) => {
      if (!response.success) {
        setError(response.error || 'Failed to join queue')
      }
    })
  }, [emit])

  /**
   * Leave matchmaking queue
   */
  const leaveQueue = useCallback(() => {
    emit(SocketEvents.MATCHMAKING.DEQUEUE, {}, (response) => {
      if (response.success) {
        setIsQueued(false)
        setMatchFound(null)
      }
    })
  }, [emit])

  /**
   * Cancel matchmaking
   */
  const cancelMatchmaking = useCallback(() => {
    emit(SocketEvents.MATCHMAKING.CANCEL, {}, (response) => {
      if (response.success) {
        setIsQueued(false)
        setMatchFound(null)
      }
    })
  }, [emit])

  /**
   * Acknowledge match
   */
  const acknowledgeMatch = useCallback((roomId) => {
    emit(SocketEvents.MATCHMAKING.ACK, { roomId }, (response) => {
      if (!response.success) {
        setError(response.error || 'Failed to acknowledge match')
      }
    })
  }, [emit])

  /**
   * Reset match state
   */
  const resetMatch = useCallback(() => {
    setMatchFound(null)
    setIsQueued(false)
    setError(null)
  }, [])

  return {
    isQueued,
    queueStatus,
    matchFound,
    error,
    joinQueue,
    leaveQueue,
    cancelMatchmaking,
    acknowledgeMatch,
    resetMatch,
  }
}

export default useMatchmaking
