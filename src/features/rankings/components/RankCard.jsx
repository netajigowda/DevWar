import { motion } from 'framer-motion'
import { TierBadge } from './TierBadge'
import { scaleIn } from '../../../animations/motion'

/**
 * RankCard Component
 * 
 * Displays player rank information with tier and statistics
 */
export function RankCard({ player, rank, showStats = true }) {
  if (!player) return null

  const { tier, tierKey, elo, winRate, wins, losses, totalMatches } = player

  return (
    <motion.div
      className="rounded-xl border-2 border-slate-700 bg-gradient-to-br from-slate-800 to-slate-900 p-6 shadow-xl"
      variants={scaleIn}
      initial="hidden"
      animate="visible"
    >
      {/* Rank Badge */}
      {rank && (
        <motion.div
          className="mb-4 text-center"
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-yellow-500 to-orange-500">
            <span className="text-lg font-bold text-white">#{rank}</span>
          </div>
        </motion.div>
      )}

      {/* Tier Badge */}
      <div className="mb-4 flex justify-center">
        <TierBadge tier={tierKey} elo={elo} size="md" />
      </div>

      {/* Tier Progress */}
      {player.tierProgress !== undefined && (
        <div className="mb-4 space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-400">Tier Progress</span>
            <span className="font-semibold text-emerald-400">{Math.round(player.tierProgress)}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-slate-700">
            <motion.div
              className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400"
              initial={{ width: 0 }}
              animate={{ width: `${player.tierProgress}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
            />
          </div>
        </div>
      )}

      {/* Statistics */}
      {showStats && (
        <div className="space-y-3">
          <div className="rounded-lg bg-slate-700/50 p-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-400">Matches</span>
              <span className="font-bold text-white">{totalMatches}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg bg-emerald-900/30 p-2 text-center">
              <span className="block text-xs text-emerald-300">Wins</span>
              <span className="block text-lg font-bold text-emerald-400">{wins}</span>
            </div>
            <div className="rounded-lg bg-red-900/30 p-2 text-center">
              <span className="block text-xs text-red-300">Losses</span>
              <span className="block text-lg font-bold text-red-400">{losses}</span>
            </div>
          </div>

          <div className="rounded-lg bg-blue-900/30 p-2 text-center">
            <span className="block text-xs text-blue-300">Win Rate</span>
            <span className="block text-lg font-bold text-blue-400">{winRate}%</span>
          </div>
        </div>
      )}
    </motion.div>
  )
}
