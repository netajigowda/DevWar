import { useContext } from 'react'
import { MatchmakingContext } from '../context/MatchmakingContext'

/**
 * useMatchmakingContext Hook
 * 
 * Custom hook to access matchmaking context
 * Provides state and actions for matchmaking operations
 */
export function useMatchmakingContext() {
  const context = useContext(MatchmakingContext)

  if (!context) {
    throw new Error('useMatchmakingContext must be used within MatchmakingProvider')
  }

  return context
}
