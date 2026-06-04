import { motion } from 'framer-motion'

/**
 * MatchmakingAnimation Component
 * 
 * Animated visual effect for searching for matches
 * Shows animated orbs and searching state
 */
export function MatchmakingAnimation({ isSearching = true, waitTime = 0 }) {
  const pulseAnimation = {
    scale: [1, 1.2, 1],
    opacity: [0.5, 1, 0.5],
    transition: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
  }

  const orbitAnimation = {
    rotate: 360,
    transition: { duration: 4, repeat: Infinity, ease: 'linear' },
  }

  return (
    <div className="flex flex-col items-center justify-center space-y-6 py-12">
      {/* Animated Orbs */}
      <motion.div
        className="relative h-32 w-32"
        animate={isSearching ? orbitAnimation : {}}
      >
        {/* Center Orb */}
        <motion.div
          className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
          animate={pulseAnimation}
        />

        {/* Orbiting Orbs */}
        {[0, 120, 240].map((angle) => (
          <motion.div
            key={angle}
            className="absolute h-3 w-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"
            style={{
              left: '50%',
              top: '50%',
              x: -6,
              y: -6,
            }}
            animate={{
              x: Math.cos((angle * Math.PI) / 180) * 50 - 6,
              y: Math.sin((angle * Math.PI) / 180) * 50 - 6,
            }}
            transition={isSearching ? { duration: 4, repeat: Infinity, ease: 'linear' } : {}}
          />
        ))}

        {/* Glow Effect */}
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-blue-500/30"
          animate={isSearching ? { scale: [1, 1.2, 1], opacity: [1, 0.5, 1] } : {}}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>

      {/* Status Text */}
      <motion.div className="text-center" animate={{ opacity: [0.8, 1, 0.8] }} transition={{ duration: 2, repeat: Infinity }}>
        <p className="text-lg font-semibold text-white">
          {isSearching ? 'Searching for opponent...' : 'Match found!'}
        </p>
        {waitTime > 0 && <p className="mt-1 text-sm text-slate-400">Wait time: {waitTime}s</p>}
      </motion.div>

      {/* Dots Animation */}
      {isSearching && (
        <motion.div className="flex space-x-2">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="h-2 w-2 rounded-full bg-blue-400"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
        </motion.div>
      )}
    </div>
  )
}
