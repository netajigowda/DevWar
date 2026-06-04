import { motion } from 'framer-motion'
import { useBattleStore } from '../store/battleStore'

export function LiveOpponentTracker() {
  const { challenge, opponent, testResults, status } = useBattleStore()

  if (status === 'matching' || !challenge || !opponent) {
    return null
  }

  const totalTests = challenge.testCases.length
  
  // Calculate user progress
  const userPassed = testResults.filter(r => r.passed).length
  const userPercent = Math.round((userPassed / totalTests) * 100)

  // Calculate opponent progress
  const opponentPassed = opponent.testCasesPassed
  const opponentPercent = Math.round((opponentPassed / totalTests) * 100)

  return (
    <div className="glass-panel border-void-800/80 bg-void-950/40 p-4 space-y-4">
      {/* Tracker Title Header */}
      <div className="flex items-center justify-between border-b border-void-900 pb-2 select-none">
        <div className="flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-neon-pink animate-pulse" />
          <h4 className="font-display text-[9px] font-bold uppercase tracking-widest text-void-300">
            Grid Telemetry Log
          </h4>
        </div>
        <span className="font-mono text-[8px] uppercase tracking-widest text-void-500">
          SOCKET_NODE_ACTIVE
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* User Telemetry Card */}
        <div className="space-y-2">
          <div className="flex items-center justify-between font-mono text-[10px]">
            <div className="flex items-center gap-1.5">
              <span className="size-2 rounded bg-neon-cyan shrink-0 shadow-[var(--shadow-glow-cyan)]" />
              <span className="font-bold text-void-100 uppercase tracking-wider">You</span>
            </div>
            
            <div className="text-right">
              <span className="font-bold text-neon-cyan">
                {userPassed} / {totalTests} Tests passed
              </span>
            </div>
          </div>

          {/* Progress bar */}
          <div className="relative h-2 w-full overflow-hidden rounded-md bg-void-900 border border-void-850">
            <motion.div
              className="absolute left-0 top-0 h-full bg-neon-cyan shadow-[var(--shadow-glow-cyan)]"
              initial={{ width: 0 }}
              animate={{ width: `${userPercent}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />
          </div>
        </div>

        {/* Opponent Telemetry Card */}
        <div className="space-y-2">
          <div className="flex items-center justify-between font-mono text-[10px]">
            <div className="flex items-center gap-1.5">
              <span className="size-2 rounded bg-neon-pink shrink-0 shadow-[0_0_8px_#f472b6]" />
              <span className="font-bold text-void-100 uppercase tracking-wider">
                {opponent.name}
              </span>
              
              {/* Opponent active states indicators */}
              {opponent.hasSubmitted ? (
                <span className="font-mono text-[7px] text-neon-pink bg-neon-pink/10 border border-neon-pink/20 px-1 py-0.2 rounded uppercase animate-pulse">
                  Submitted
                </span>
              ) : opponent.isTyping ? (
                <span className="font-mono text-[7px] text-neon-green bg-neon-green/10 border border-neon-green/20 px-1 py-0.2 rounded uppercase animate-pulse">
                  Typing...
                </span>
              ) : (
                <span className="font-mono text-[7px] text-void-500 bg-void-900 border border-void-800 px-1 py-0.2 rounded uppercase">
                  Idle
                </span>
              )}
            </div>
            
            <div className="text-right">
              <span className="font-bold text-neon-pink">
                {opponentPassed} / {totalTests} Tests passed
              </span>
            </div>
          </div>

          {/* Progress bar */}
          <div className="relative h-2 w-full overflow-hidden rounded-md bg-void-900 border border-void-850">
            <motion.div
              className="absolute left-0 top-0 h-full bg-neon-pink shadow-[0_0_8px_rgba(244,114,182,0.6)]"
              initial={{ width: 0 }}
              animate={{ width: `${opponentPercent}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
