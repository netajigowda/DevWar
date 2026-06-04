import { motion } from 'framer-motion'
import { TierBadge } from './TierBadge'
import { staggerContainer, staggerItem } from '../../../animations/motion'

/**
 * TierDistribution Component
 * 
 * Shows distribution of players across tiers
 */
export function TierDistribution({ distribution = [] }) {
  if (!distribution || distribution.length === 0) {
    return (
      <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-8 text-center">
        <p className="text-slate-400">No tier data available</p>
      </div>
    )
  }

  const maxCount = Math.max(...distribution.map((d) => d.count))

  return (
    <motion.div
      className="space-y-4"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
    >
      <h2 className="text-xl font-bold text-white">Tier Distribution</h2>

      <div className="space-y-4 rounded-lg border border-slate-700 bg-slate-800/50 p-6">
        {distribution.map((tier) => (
          <motion.div key={tier.key} className="space-y-2" variants={staggerItem}>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <TierBadge tier={tier.key} size="sm" />
                <span className="font-semibold text-white">{tier.name}</span>
              </div>
              <span className="text-sm text-slate-400">
                {tier.count} players ({tier.percentage}%)
              </span>
            </div>

            {/* Bar Chart */}
            <motion.div
              className="h-8 overflow-hidden rounded-lg bg-slate-700/50"
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: 0.5 }}
            >
              <motion.div
                className="h-full bg-gradient-to-r from-blue-500 to-cyan-400"
                initial={{ width: 0 }}
                animate={{ width: `${(tier.count / maxCount) * 100}%` }}
                transition={{ duration: 0.8, delay: 0.2 }}
              />
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Stats */}
      <motion.div className="grid gap-4 md:grid-cols-3" variants={staggerContainer}>
        <motion.div
          className="rounded-lg bg-gradient-to-br from-blue-900/50 to-blue-800/50 p-4 text-center"
          variants={staggerItem}
        >
          <div className="text-sm text-blue-300">Total Players</div>
          <div className="text-2xl font-bold text-blue-400">
            {distribution.reduce((sum, tier) => sum + tier.count, 0)}
          </div>
        </motion.div>

        <motion.div
          className="rounded-lg bg-gradient-to-br from-purple-900/50 to-purple-800/50 p-4 text-center"
          variants={staggerItem}
        >
          <div className="text-sm text-purple-300">Most Common</div>
          <div className="text-2xl font-bold text-purple-400">
            {distribution.reduce((prev, current) => (prev.count > current.count ? prev : current))?.name}
          </div>
        </motion.div>

        <motion.div
          className="rounded-lg bg-gradient-to-br from-emerald-900/50 to-emerald-800/50 p-4 text-center"
          variants={staggerItem}
        >
          <div className="text-sm text-emerald-300">Tier Count</div>
          <div className="text-2xl font-bold text-emerald-400">{distribution.length}</div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
