import { motion } from 'framer-motion'
import { TierBadge } from './TierBadge'
import { staggerItem } from '../../../animations/motion'

/**
 * LeaderboardRow Component
 * 
 * Single row in leaderboard table
 */
export function LeaderboardRow({ player, rank, isHighlighted = false }) {
  if (!player) return null

  const { username, avatar, tier, tierKey, elo, wins, losses, totalMatches, winRate } = player

  return (
    <motion.tr
      className={`border-b border-slate-700 transition-colors duration-200 hover:bg-slate-700/50 ${
        isHighlighted ? 'bg-slate-700/30' : 'bg-slate-800/20'
      }`}
      variants={staggerItem}
    >
      {/* Rank */}
      <td className="px-4 py-3">
        <motion.span
          className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-yellow-500 to-orange-500 font-bold text-white"
          animate={{ scale: isHighlighted ? [1, 1.1, 1] : 1 }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          #{rank}
        </motion.span>
      </td>

      {/* Player Info */}
      <td className="px-4 py-3">
        <div className="flex items-center space-x-3">
          {avatar ? (
            <img src={avatar} alt={username} className="h-8 w-8 rounded-full" />
          ) : (
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-500">
              <span className="text-xs font-bold text-white">{username?.charAt(0)}</span>
            </div>
          )}
          <span className="font-semibold text-white">{username}</span>
        </div>
      </td>

      {/* Tier */}
      <td className="px-4 py-3">
        <TierBadge tier={tierKey} size="sm" />
      </td>

      {/* ELO */}
      <td className="px-4 py-3">
        <span className="font-bold text-cyan-400">{elo}</span>
      </td>

      {/* Win Rate */}
      <td className="px-4 py-3 text-center">
        <span className="inline-block rounded-lg bg-blue-900/30 px-3 py-1 font-semibold text-blue-400">
          {winRate}%
        </span>
      </td>

      {/* Matches */}
      <td className="px-4 py-3 text-center text-slate-300">
        <div className="text-sm">{wins}W-{losses}L</div>
        <div className="text-xs text-slate-500">{totalMatches} matches</div>
      </td>
    </motion.tr>
  )
}
