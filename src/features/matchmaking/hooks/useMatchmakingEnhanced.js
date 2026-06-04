import { useEffect, useMemo } from 'react'
import { useMatchmakingContext } from './useMatchmakingContext'

/**
 * Enhanced useMatchmaking Hook
 * 
 * Provides comprehensive matchmaking functionality:
 * - Queue management
 * - Real-time stats
 * - Match notifications
 * - Wait time tracking
 */
export function useMatchmaking() {
  const { state, actions } = useMatchmakingContext()

  const {
    isQueued,
    matchFound,
    queueStatus,
    onlinePlayerCount,
    queueStats,
    error,
    loading,
    waitTime,
    matchmakingMode,
  } = state

  const {
    joinQueue,
    leaveQueue,
    cancelMatchmaking,
    acknowledgeMatch,
    getQueueStats,
    getOnlinePlayerCount,
    getQueueInfo,
    resetMatch,
  } = actions

  // Fetch queue stats on mount and periodically
  useEffect(() => {
    getQueueStats()
    getOnlinePlayerCount()

    const interval = setInterval(() => {
      if (!isQueued && !matchFound) {
        getQueueStats()
        getOnlinePlayerCount()
      }
    }, 5000)

    return () => clearInterval(interval)
  }, [getQueueStats, getOnlinePlayerCount, isQueued, matchFound])

  // Fetch queue info when queued
  useEffect(() => {
    if (isQueued) {
      getQueueInfo()
    }
  }, [isQueued, getQueueInfo])

  // Calculate match quality score based on ELO difference
  const matchQualityScore = useMemo(() => {
    if (!matchFound) return 0

    const opponent = matchFound.opponent
    if (!opponent) return 0

    // Assuming current player ELO is available in matchFound
    const currentElo = matchFound.currentElo || 1000
    const opponentElo = opponent.elo || 1000
    const eloDiff = Math.abs(currentElo - opponentElo)

    // Score: 100 for perfect match, decreases with ELO difference
    if (eloDiff === 0) return 100
    if (eloDiff <= 50) return 95
    if (eloDiff <= 100) return 85
    if (eloDiff <= 150) return 75
    if (eloDiff <= 200) return 65
    return Math.max(50, 100 - (eloDiff - 200) / 10)
  }, [matchFound])

  return {
    // State
    isQueued,
    matchFound,
    queueStatus,
    onlinePlayerCount,
    queueStats,
    error,
    loading,
    waitTime,
    matchmakingMode,
    matchQualityScore,

    // Actions
    joinQueue,
    leaveQueue,
    cancelMatchmaking,
    acknowledgeMatch,
    getQueueStats,
    getOnlinePlayerCount,
    getQueueInfo,
    resetMatch,
  }
}
