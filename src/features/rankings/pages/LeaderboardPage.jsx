import { useEffect, useState } from 'react'
import { useRankings } from '../hooks/useRankings'
import { LeaderboardTable } from '../components/LeaderboardTable'
import { TopPlayerShowcase } from '../components/TopPlayerShowcase'
import { TierDistribution } from '../components/TierDistribution'
import { LeaderboardFilters } from '../components/LeaderboardFilters'
import { RankCard } from '../components/RankCard'
import { AppLayout } from '../../../layouts/AppLayout'
import { motion } from 'framer-motion'

/**
 * Tier definitions for filter dropdown
 */
const TIERS = [
  { key: 'bronze', name: '🥉 Bronze' },
  { key: 'silver', name: '🥈 Silver' },
  { key: 'gold', name: '🥇 Gold' },
  { key: 'platinum', name: '💎 Platinum' },
  { key: 'diamond', name: '💠 Diamond' },
  { key: 'master', name: '👑 Master' },
]

/**
 * LeaderboardPage Component
 * 
 * Main leaderboard page with global rankings and tier views
 */
export function LeaderboardPage() {
  const rankings = useRankings()
  const [currentPage, setCurrentPage] = useState(1)
  const [view, setView] = useState('global') // 'global' or 'tier'
  const [filters, setFilters] = useState({
    tier: null,
    sortBy: 'elo',
    minMatches: 0,
    limit: 50,
    offset: 0,
  })

  // Fetch global leaderboard on mount
  useEffect(() => {
    rankings.getGlobalLeaderboard({
      onlyRanked: false,
      limit: filters.limit,
      offset: filters.offset,
    })
  }, [filters.offset, filters.limit])

  // Fetch tier leaderboard when tier changes
  useEffect(() => {
    if (view === 'tier' && filters.tier) {
      rankings.getTierLeaderboard(filters.tier, {
        limit: filters.limit,
        offset: filters.offset,
      })
    }
  }, [view, filters.tier, filters.offset, filters.limit])

  // Fetch top players
  useEffect(() => {
    rankings.getTopPlayers(10)
  }, [])

  // Fetch tier distribution
  useEffect(() => {
    rankings.getTierDistribution()
  }, [])

  const handlePageChange = (newPage) => {
    if (newPage < 1) return
    setCurrentPage(newPage)
    const newOffset = (newPage - 1) * filters.limit
    setFilters((prev) => ({ ...prev, offset: newOffset }))
  }

  const handleFilterChange = (newFilters) => {
    setCurrentPage(1)
    setFilters(newFilters)
  }

  const leaderboardData =
    view === 'global' ? rankings.state.globalLeaderboard : rankings.state.tierLeaderboard
  const totalCount =
    view === 'global'
      ? rankings.state.leaderboardStats?.totalPlayers || 0
      : rankings.state.tierLeaderboard?.length || 0

  return (
    <AppLayout>
      <motion.div
        className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 px-4 py-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mx-auto max-w-7xl space-y-8">
          {/* Header */}
          <motion.div
            className="text-center"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-5xl font-bold text-white">Global Leaderboard</h1>
            <p className="mt-2 text-lg text-slate-400">
              Compete with players worldwide and climb the ranks
            </p>
          </motion.div>

          {/* Top Players Showcase */}
          <motion.section
            className="rounded-lg border border-slate-700 bg-slate-800/50 p-8"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <TopPlayerShowcase players={rankings.state.topPlayers} />
          </motion.section>

          {/* Tier Distribution */}
          <motion.section
            className="rounded-lg border border-slate-700 bg-slate-800/50 p-8"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <TierDistribution distribution={rankings.state.tierDistribution} />
          </motion.section>

          {/* View Selector */}
          <motion.div
            className="flex gap-4"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <button
              onClick={() => {
                setView('global')
                setCurrentPage(1)
              }}
              className={`flex-1 rounded-lg px-6 py-3 font-semibold transition-all ${
                view === 'global'
                  ? 'bg-blue-500 text-white shadow-lg'
                  : 'border border-slate-700 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Global Rankings
            </button>
            <button
              onClick={() => {
                setView('tier')
                setCurrentPage(1)
              }}
              className={`flex-1 rounded-lg px-6 py-3 font-semibold transition-all ${
                view === 'tier'
                  ? 'bg-blue-500 text-white shadow-lg'
                  : 'border border-slate-700 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Tier Rankings
            </button>
          </motion.div>

          {/* Filters */}
          <motion.section
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <LeaderboardFilters
              filters={filters}
              onFilterChange={handleFilterChange}
              tiers={TIERS}
            />
          </motion.section>

          {/* Leaderboard Table */}
          <motion.section
            className="rounded-lg border border-slate-700 bg-slate-800/50 p-8"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            {rankings.state.loading && (
              <div className="flex items-center justify-center py-12">
                <div className="text-center">
                  <div className="mb-4 animate-spin text-4xl">⚙️</div>
                  <p className="text-slate-400">Loading leaderboard...</p>
                </div>
              </div>
            )}

            {!rankings.state.loading && rankings.state.error && (
              <div className="rounded-lg bg-red-900/30 p-4 text-red-300">
                <p>Error: {rankings.state.error}</p>
              </div>
            )}

            {!rankings.state.loading && !rankings.state.error && (
              <LeaderboardTable
                players={leaderboardData}
                currentPage={currentPage}
                pageSize={filters.limit}
                totalPlayers={totalCount}
                onPageChange={handlePageChange}
              />
            )}
          </motion.section>
        </div>
      </motion.div>
    </AppLayout>
  )
}
