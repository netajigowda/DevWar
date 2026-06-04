import { motion } from 'framer-motion'
import { staggerContainer, staggerItem } from '../../../animations/motion'

/**
 * PlayerStats Component
 * 
 * Displays detailed player statistics
 */
export function PlayerStats({ player }) {
  if (!player) return null

  const stats = [
    { label: 'ELO Rating', value: player.elo, color: 'cyan', icon: '📊' },
    { label: 'Total Matches', value: player.totalMatches, color: 'blue', icon: '⚔️' },
    { label: 'Wins', value: player.wins, color: 'emerald', icon: '✅' },
    { label: 'Losses', value: player.losses, color: 'red', icon: '❌' },
    { label: 'Win Rate', value: `${player.winRate}%`, color: 'purple', icon: '📈' },
    { label: 'Streak', value: player.streak || 0, color: 'orange', icon: '🔥' },
  ]

  const colorClasses = {
    cyan: 'from-cyan-500 to-cyan-600',
    blue: 'from-blue-500 to-blue-600',
    emerald: 'from-emerald-500 to-emerald-600',
    red: 'from-red-500 to-red-600',
    purple: 'from-purple-500 to-purple-600',
    orange: 'from-orange-500 to-orange-600',
  }

  return (
    <motion.div
      className="grid gap-4 md:grid-cols-3 lg:grid-cols-6"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
    >
      {stats.map((stat) => (
        <motion.div
          key={stat.label}
          className={`rounded-lg bg-gradient-to-br ${colorClasses[stat.color]} p-4 text-white shadow-lg`}
          variants={staggerItem}
          whileHover={{ scale: 1.05 }}
        >
          <div className="mb-2 text-2xl">{stat.icon}</div>
          <div className="text-xs font-semibold text-white/70">{stat.label}</div>
          <motion.div
            className="text-2xl font-bold"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.4 }}
          >
            {stat.value}
          </motion.div>
        </motion.div>
      ))}
    </motion.div>
  )
}
