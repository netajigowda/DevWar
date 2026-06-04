import { useContext } from 'react'
import { RankingsContext } from '../context/RankingsContext'

/**
 * useRankings Hook
 * 
 * Access rankings context with all state and actions
 */
export function useRankings() {
  const context = useContext(RankingsContext)

  if (!context) {
    throw new Error('useRankings must be used within RankingsProvider')
  }

  return context
}
