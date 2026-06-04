import { motion } from 'framer-motion'
import { TierBadge } from './TierBadge'
import { staggerContainer, staggerItem } from '../../../animations/motion'

/**
 * TopPlayerShowcase Component
 * 
 * Displays top 3 players with podium animation
 */
export function TopPlayerShowcase({ players }) {
  if (!players || players.length === 0) {
    return null
  }

  const podiumPositions = [
    { position: 1, label: '🥇 1st', height: 'h-56', medal: '🥇' },
    { position: 0, label: '🥈 2nd', height: 'h-40', medal: '🥈' },
    { position: 2, label: '🥉 3rd', height: 'h-32', medal: '🥉' },
  ]

  // Reorder to show 2nd, 1st, 3rd for visual podium effect
  const displayOrder = [1, 0, 2]

  return (
    <motion.div
      className="space-y-6"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
    >
      <h2 className="text-2xl font-bold text-white">Top Players</h2>

      {/* Podium */}
      <motion.div
        className="flex items-end justify-center gap-4 py-8"
        variants={staggerItem}
      >
        {displayOrder.map((order, idx) => {
          const player = players[order]
          if (!player) return null

          const pos = podiumPositions[idx]

          return (
            <motion.div
              key={player.userId}
              className="flex flex-col items-center"
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: idx * 0.2 }}
            >
              {/* Medal */}
              <motion.div
                className="mb-2 text-5xl"
                animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: idx * 0.2 }}
              >
                {pos.medal}
              </motion.div>

              {/* Avatar */}
              <motion.div
                className="mb-3 overflow-hidden rounded-full border-4 border-yellow-400"
                whileHover={{ scale: 1.1 }}
              >
                {player.avatar ? (
                  <img src={player.avatar} alt={player.username} className="h-20 w-20 object-cover" />
                ) : (
                  <div className="flex h-20 w-20 items-center justify-center bg-gradient-to-br from-blue-500 to-purple-500">
                    <span className="text-2xl font-bold text-white">{player.username?.charAt(0)}</span>
                  </div>
                )}
              </motion.div>

              {/* Podium Base */}
              <motion.div
                className={`${pos.height} w-28 rounded-t-lg bg-gradient-to-b from-yellow-400 to-yellow-600 p-3 text-center shadow-xl`}
                layoutId={`podium-${order}`}
              >
                <div className="space-y-2">
                  <h3 className="font-bold text-slate-900">{player.username}</h3>
                  <TierBadge tier={player.tierKey} size="sm" />
                  <div className="text-sm font-bold text-slate-900">{player.elo} ELO</div>
                </div>
              </motion.div>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Stats */}
      <motion.div className="grid gap-4 md:grid-cols-3" variants={staggerContainer}>
        {players.slice(0, 3).map((player, idx) => (
          <motion.div
            key={player.userId}
            className="rounded-lg border border-slate-700 bg-slate-800/50 p-4"
            variants={staggerItem}
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="font-bold text-white">#{idx + 1} {player.username}</span>
              <span className="text-lg">🏆</span>
            </div>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-400">Win Rate:</span>
                <span className="font-semibold text-blue-400">{player.winRate}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Matches:</span>
                <span className="font-semibold text-white">{player.totalMatches}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Record:</span>
                <span className="font-semibold text-emerald-400">{player.wins}W-{player.losses}L</span>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  )
}
