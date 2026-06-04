import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '@/features/auth/hooks'
import { useBattleStore } from '../store/battleStore'
import { ROUTES } from '@/constants'

export function BattleHeader() {
  const { displayName, avatarUrl } = useAuth()
  const { timeLeft, opponent, status, roomId, battleOutcome } = useBattleStore()

  // Format time (timeLeft is in seconds)
  const formatTime = (sec) => {
    const minutes = Math.floor(sec / 60)
    const seconds = sec % 60
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
  }

  const isLowTime = timeLeft < 30 && timeLeft > 0
  const finalUserAvatar = avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop'

  return (
    <motion.header
      initial={{ y: -15, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="glass-panel border-void-800/80 bg-void-950/80 px-4 py-3 sm:px-6 relative overflow-hidden"
    >
      {/* Top micro-laser indicator */}
      <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-neon-cyan/30 to-transparent" />
      
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {/* Left Side: Active Room / Exit */}
        <div className="flex items-center gap-3">
          <div className="size-2 rounded-full bg-neon-cyan animate-pulse shadow-[var(--shadow-glow-cyan)]" />
          <div>
            <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-void-500">Live Combat Grid</span>
            <h2 className="font-display text-xs font-bold uppercase tracking-wider text-void-200 leading-none">
              ROOM: {roomId ? roomId.toUpperCase() : 'QUEUING...'}
            </h2>
          </div>
          {status === 'completed' && (
            <Link
              to={ROUTES.DASHBOARD}
              className="ml-4 font-mono text-[9px] uppercase tracking-wider border border-neon-cyan/20 bg-neon-cyan/5 text-neon-cyan hover:bg-neon-cyan/15 px-2 py-1 rounded transition-colors"
            >
              Exit Arena
            </Link>
          )}
        </div>

        {/* Center: Glowing Count-down Timer */}
        <div className="flex flex-col items-center justify-center shrink-0 min-w-[120px]">
          {status === 'matching' ? (
            <span className="font-display text-xs font-bold text-neon-cyan animate-pulse tracking-widest uppercase">
              Matching Operators...
            </span>
          ) : status === 'completed' ? (
            <span className={`font-display text-sm font-bold tracking-widest uppercase ${
              battleOutcome === 'win' ? 'text-neon-green shadow-glow-green' : 'text-neon-pink'
            }`}>
              SYSTEM TERMINATED: {battleOutcome?.toUpperCase()}
            </span>
          ) : (
            <div className="text-center">
              <span className="font-mono text-[8px] uppercase tracking-[0.3em] text-void-500 block leading-none mb-1">
                Security Core Evacuation
              </span>
              <motion.span
                className={`font-mono text-xl font-bold tracking-wider leading-none select-none ${
                  isLowTime
                    ? 'text-neon-pink drop-shadow-[0_0_8px_#f472b6] animate-pulse'
                    : 'text-neon-cyan drop-shadow-[0_0_6px_rgba(0,240,255,0.4)]'
                }`}
                animate={isLowTime ? { scale: [1, 1.08, 1] } : {}}
                transition={isLowTime ? { repeat: Infinity, duration: 1, ease: 'easeInOut' } : {}}
              >
                {formatTime(timeLeft)}
              </motion.span>
            </div>
          )}
        </div>

        {/* Right Side: Competitors VS Panel */}
        <div className="flex items-center justify-end gap-3.5">
          {/* User profile Summary */}
          <div className="flex items-center gap-2">
            <div className="text-right">
              <h5 className="font-display text-xs font-bold text-void-100 uppercase tracking-wider leading-none">
                {displayName}
              </h5>
              <span className="font-mono text-[8px] text-neon-cyan leading-none block mt-0.5">
                Operator [1420 ELO]
              </span>
            </div>
            <div className="size-8.5 rounded-lg border border-void-700 bg-void-900 overflow-hidden shrink-0">
              <img src={finalUserAvatar} alt="" className="size-full object-cover" />
            </div>
          </div>

          {/* Neon VS Separator */}
          <span className="font-display text-xs font-black italic text-void-500 select-none px-1">
            VS
          </span>

          {/* Opponent Profile Summary */}
          {opponent ? (
            <div className="flex items-center gap-2">
              <div className="size-8.5 rounded-lg border border-neon-pink/30 bg-void-900 overflow-hidden shrink-0 shadow-[0_0_6px_rgba(244,114,182,0.1)]">
                <img src={opponent.avatar} alt="" className="size-full object-cover" />
              </div>
              <div>
                <h5 className="font-display text-xs font-bold text-void-100 uppercase tracking-wider leading-none">
                  {opponent.name}
                </h5>
                <span className="font-mono text-[8px] text-neon-pink leading-none block mt-0.5">
                  {opponent.title} [{opponent.elo} ELO]
                </span>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2 opacity-50">
              <div className="size-8.5 rounded-lg border border-dashed border-void-700 bg-void-950 flex items-center justify-center shrink-0">
                <span className="font-mono text-[10px] text-void-500">?</span>
              </div>
              <div>
                <h5 className="font-display text-xs font-semibold text-void-400 uppercase tracking-wider leading-none">
                  SEARCHING...
                </h5>
                <span className="font-mono text-[8px] text-void-500 leading-none block mt-0.5">
                  Grid node searching
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.header>
  )
}
