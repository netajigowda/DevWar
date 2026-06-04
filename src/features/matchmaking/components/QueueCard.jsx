import { motion } from 'framer-motion'
import { fadeUp } from '../../../animations/motion'
import { Button } from '../../../components/ui/Button'

/**
 * QueueCard Component
 * 
 * Shows current queue status and allows user to leave queue
 * Displays wait time and estimated time to match
 */
export function QueueCard({ waitTime = 0, onLeaveQueue, isLoading = false }) {
  // Estimate based on queue size (simulated)
  const estimatedWaitTime = Math.max(30, Math.random() * 120)
  const progress = Math.min((waitTime / estimatedWaitTime) * 100, 100)

  return (
    <motion.div
      className="rounded-xl border-2 border-gradient-to-r from-emerald-500 to-cyan-500 border-slate-600 bg-gradient-to-br from-slate-800 to-slate-900 p-8 shadow-2xl"
      variants={fadeUp}
      initial="hidden"
      animate="visible"
    >
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">In Queue</h2>
        <motion.div
          className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-cyan-400"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="text-xl">🔍</span>
        </motion.div>
      </div>

      {/* Wait Time Display */}
      <div className="mb-6 text-center">
        <motion.div
          className="text-5xl font-bold text-cyan-400"
          key={waitTime}
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          {waitTime}s
        </motion.div>
        <p className="mt-2 text-sm text-slate-400">
          Searching for opponent
          <motion.span
            animate={{ opacity: [1, 0.4, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            ...
          </motion.span>
        </p>
      </div>

      {/* Progress Bar */}
      <div className="mb-6 space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-400">Estimated wait:</span>
          <span className="text-emerald-400">{Math.round(estimatedWaitTime)}s</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-slate-700">
          <motion.div
            className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </div>
      </div>

      {/* Tips */}
      <div className="mb-6 rounded-lg bg-slate-700/30 p-3">
        <p className="text-xs text-slate-300">
          💡 Tip: Your match will be based on your skill level and wait time. Longer waits may result in better matches!
        </p>
      </div>

      {/* Leave Button */}
      <Button
        onClick={onLeaveQueue}
        disabled={isLoading}
        className="w-full bg-slate-700 text-white hover:bg-slate-600"
        variant="secondary"
      >
        {isLoading ? 'Leaving...' : 'Leave Queue'}
      </Button>
    </motion.div>
  )
}
