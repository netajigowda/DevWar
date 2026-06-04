import { motion } from 'framer-motion'
import { fadeIn, scaleIn, staggerContainer, staggerItem } from '../../../animations/motion'

/**
 * QueueStats Component
 * 
 * Displays real-time queue statistics
 * - Online player count
 * - ELO distribution
 * - Average wait time
 */
export function QueueStats({ stats, onlineCount }) {
  if (!stats) {
    return (
      <motion.div
        className="rounded-lg border border-slate-700 bg-slate-900/50 p-6"
        initial="hidden"
        animate="visible"
        variants={fadeIn}
      >
        <p className="text-slate-400">Loading statistics...</p>
      </motion.div>
    )
  }

  const { avgWaitTime, eloDistribution } = stats

  return (
    <motion.div
      className="space-y-4"
      initial="hidden"
      animate="visible"
      variants={staggerContainer}
    >
      {/* Online Players */}
      <motion.div
        className="rounded-lg border border-slate-700 bg-gradient-to-br from-slate-800 to-slate-900 p-4"
        variants={staggerItem}
      >
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-slate-400">Online Players</span>
          <motion.span
            className="text-2xl font-bold text-emerald-400"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            {onlineCount}
          </motion.span>
        </div>
      </motion.div>

      {/* Queue Wait Time */}
      <motion.div
        className="rounded-lg border border-slate-700 bg-gradient-to-br from-slate-800 to-slate-900 p-4"
        variants={staggerItem}
      >
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-slate-400">Avg Wait Time</span>
          <span className="text-lg font-semibold text-blue-400">
            {avgWaitTime}s
          </span>
        </div>
      </motion.div>

      {/* ELO Distribution */}
      <motion.div
        className="rounded-lg border border-slate-700 bg-gradient-to-br from-slate-800 to-slate-900 p-4"
        variants={staggerItem}
      >
        <h3 className="mb-3 text-sm font-medium text-slate-400">Skill Distribution</h3>
        <div className="grid grid-cols-5 gap-2">
          {[
            { label: 'Bronze', value: eloDistribution?.bronze || 0, color: 'bg-orange-500' },
            { label: 'Silver', value: eloDistribution?.silver || 0, color: 'bg-slate-400' },
            { label: 'Gold', value: eloDistribution?.gold || 0, color: 'bg-yellow-500' },
            { label: 'Plat', value: eloDistribution?.platinum || 0, color: 'bg-cyan-400' },
            { label: 'Diamond', value: eloDistribution?.diamond || 0, color: 'bg-purple-500' },
          ].map((tier) => (
            <div key={tier.label} className="text-center">
              <div className={`mx-auto mb-1 h-1 w-full rounded ${tier.color}`} />
              <p className="text-xs text-slate-400">{tier.value}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}
