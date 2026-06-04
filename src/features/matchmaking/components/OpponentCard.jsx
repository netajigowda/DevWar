import { motion } from 'framer-motion'
import { scaleIn } from '../../../animations/motion'

/**
 * OpponentCard Component
 * 
 * Displays matched opponent information
 * Shows username, avatar, ELO rating, and match quality
 */
export function OpponentCard({ opponent, quality = 85 }) {
  if (!opponent) return null

  const getQualityColor = (score) => {
    if (score >= 90) return 'text-emerald-400'
    if (score >= 75) return 'text-blue-400'
    if (score >= 60) return 'text-yellow-400'
    return 'text-orange-400'
  }

  const getQualityLabel = (score) => {
    if (score >= 90) return 'Perfect Match'
    if (score >= 75) return 'Great Match'
    if (score >= 60) return 'Good Match'
    return 'Fair Match'
  }

  return (
    <motion.div
      className="rounded-lg border-2 border-gradient-to-r from-blue-500 to-purple-500 border-slate-700 bg-gradient-to-br from-slate-800 to-slate-900 p-6"
      variants={scaleIn}
      initial="hidden"
      animate="visible"
    >
      {/* Avatar */}
      <div className="mb-4 flex justify-center">
        <motion.div
          className="relative h-24 w-24"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {opponent.avatar ? (
            <img
              src={opponent.avatar}
              alt={opponent.username}
              className="h-full w-full rounded-full border-2 border-blue-500/50 object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center rounded-full border-2 border-blue-500/50 bg-gradient-to-br from-blue-600 to-purple-600">
              <span className="text-2xl font-bold text-white">
                {opponent.username?.charAt(0).toUpperCase()}
              </span>
            </div>
          )}
        </motion.div>
      </div>

      {/* Username */}
      <h2 className="mb-2 text-center text-xl font-bold text-white">{opponent.username}</h2>

      {/* ELO Rating */}
      <div className="mb-4 flex items-center justify-center space-x-2 rounded-lg bg-slate-700/50 py-2 px-4">
        <span className="text-sm text-slate-400">Skill Rating</span>
        <span className="font-bold text-cyan-400">{opponent.elo}</span>
      </div>

      {/* Match Quality */}
      <motion.div className="rounded-lg bg-slate-700/50 p-3">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-sm text-slate-400">Match Quality</span>
          <span className={`font-bold ${getQualityColor(quality)}`}>{quality}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-slate-800">
          <motion.div
            className="h-full bg-gradient-to-r from-blue-500 to-cyan-400"
            initial={{ width: 0 }}
            animate={{ width: `${quality}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
          />
        </div>
        <p className={`mt-2 text-center text-xs font-semibold ${getQualityColor(quality)}`}>
          {getQualityLabel(quality)}
        </p>
      </motion.div>
    </motion.div>
  )
}
