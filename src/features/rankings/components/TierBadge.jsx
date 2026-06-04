import { motion } from 'framer-motion'

/**
 * TierBadge Component
 * 
 * Displays tier information with icon and color
 */
export function TierBadge({ tier, elo, size = 'md' }) {
  const tierIcons = {
    BRONZE: '🥉',
    SILVER: '🥈',
    GOLD: '🥇',
    PLATINUM: '💎',
    DIAMOND: '💠',
    MASTER: '👑',
  }

  const tierColors = {
    BRONZE: 'from-orange-600 to-orange-400',
    SILVER: 'from-slate-500 to-slate-300',
    GOLD: 'from-yellow-600 to-yellow-400',
    PLATINUM: 'from-cyan-500 to-cyan-300',
    DIAMOND: 'from-blue-500 to-cyan-400',
    MASTER: 'from-purple-600 to-pink-500',
  }

  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-2 text-sm',
    lg: 'px-4 py-3 text-base',
  }

  return (
    <motion.div
      className={`inline-flex items-center space-x-2 rounded-lg bg-gradient-to-r ${tierColors[tier] || tierColors.BRONZE} ${sizeClasses[size]} font-bold text-white shadow-lg`}
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <span>{tierIcons[tier]}</span>
      <span>{tier}</span>
      {elo && <span className="text-opacity-80">({elo})</span>}
    </motion.div>
  )
}
