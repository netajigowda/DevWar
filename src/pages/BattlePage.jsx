import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useParams, Link } from 'react-router-dom'
import { useBattleStore } from '../features/battle/store/battleStore'
import {
  BattleHeader,
  ProblemPanel,
  EditorPanel,
  ConsolePanel,
  LiveOpponentTracker
} from '../features/battle/components'
import { BattleReplayPanel } from '../features/battle/components/BattleReplayPanel'
import { pageTransition, fadeOverlay, scaleIn } from '@/animations/motion'
import { ROUTES } from '@/constants'
import { useAppStore } from '@/store/useAppStore'
import { useSoundEffects } from '@/hooks/useSoundEffects'

export function BattlePage() {
  const { roomId } = useParams()
  const {
    status,
    startMatchmaking,
    tickTimer,
    runTests,
    submitChallenge,
    timeLeft,
    battleOutcome,
    eloDelta,
    speedMinutes,
    speedSeconds,
    opponent,
    challenge,
    replayEvents
  } = useBattleStore()
  const { state, notify, setTheme } = useAppStore()
  const { playSound } = useSoundEffects()
  const [replayActive, setReplayActive] = useState(false)
  const [replayIndex, setReplayIndex] = useState(0)

  // Start matchmaking sequence automatically on mount
  useEffect(() => {
    startMatchmaking(roomId || 'cyber-arena-303')
  }, [roomId, startMatchmaking])

  // Count-down active timer loop
  useEffect(() => {
    if (status !== 'active') return

    const timer = setInterval(() => {
      tickTimer()
    }, 1000)

    return () => clearInterval(timer)
  }, [status, tickTimer])

  useEffect(() => {
    if (status === 'matching') {
      playSound('match')
      notify('Premium matching engaged. Incoming opponent lock.', 'info')
    }
    if (status === 'completed') {
      playSound(battleOutcome === 'win' ? 'success' : 'warning')
      notify(
        battleOutcome === 'win'
          ? 'Victory unlocked: cinematic end sequence ready.'
          : 'Battle concluded. Review your replay to improve.',
        battleOutcome === 'win' ? 'success' : 'warning',
      )
    }
    prevStatus.current = status
  }, [status, battleOutcome, notify, playSound])

  useEffect(() => {
    if (!replayActive || replayEvents.length === 0) return
    if (replayIndex >= replayEvents.length - 1) {
      setReplayActive(false)
      return
    }

    const timer = setTimeout(() => {
      setReplayIndex((current) => Math.min(current + 1, replayEvents.length - 1))
    }, 1400)

    return () => clearTimeout(timer)
  }, [replayActive, replayIndex, replayEvents.length])

  useEffect(() => {
    if (!replayEvents.length) {
      setReplayIndex(0)
    } else if (replayIndex >= replayEvents.length) {
      setReplayIndex(replayEvents.length - 1)
    }
  }, [replayEvents.length])

  useEffect(() => {
    const handleShortcut = (event) => {
      if (!event.altKey || event.repeat) return

      switch (event.key.toLowerCase()) {
        case 'r':
          runTests()
          notify('Premium shortcut: Run Tests', 'info')
          break
        case 's':
          submitChallenge(false)
          notify('Premium shortcut: Submit Solution', 'info')
          break
        case 'p':
          setReplayActive((open) => !open)
          notify('Premium shortcut: Replay toggle', 'info')
          break
        case 't':
          setTheme(state.theme === 'dark' ? 'synth' : state.theme === 'synth' ? 'forest' : 'dark')
          break
        default:
          break
      }
    }

    window.addEventListener('keydown', handleShortcut)
    return () => window.removeEventListener('keydown', handleShortcut)
  }, [runTests, submitChallenge, setTheme, state.theme, notify])

  return (
    <div className="relative flex flex-col h-[calc(100dvh-32px)] lg:h-[calc(100dvh-64px)] gap-4 select-none">
      {/* Active Battle Header */}
      <BattleHeader />

      <div className="flex-1 min-h-0 relative">
        <AnimatePresence mode="wait">
          {status === 'matching' ? (
            /* Matchmaking Hologram Screen */
            <motion.div
              key="matchmaking-screen"
              variants={pageTransition}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-void-950/40 p-6 text-center glass-panel border-void-800"
            >
              <div className="absolute right-0 top-0 size-96 bg-radial from-neon-cyan/5 to-transparent blur-3xl pointer-events-none" />
              
              {/* Radar Circle Loader */}
              <div className="relative size-40 flex items-center justify-center mb-6">
                <motion.div
                  className="absolute inset-0 rounded-full border border-neon-cyan/20"
                  animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0.6, 0.3] }}
                  transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                />
                <motion.div
                  className="absolute inset-4 rounded-full border border-neon-purple/20"
                  animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.5, 0.2] }}
                  transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                />
                
                {/* Sweeping radar line */}
                <motion.div
                  className="absolute size-full rounded-full border-t border-l border-neon-cyan/60"
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 2.2, ease: 'linear' }}
                />

                {/* Rotating gladiator logo in the center */}
                <span className="font-display text-2xl font-black italic tracking-widest text-gradient animate-pulse">
                  DB
                </span>
              </div>

              {/* Status information */}
              <h3 className="heading-section text-gradient">
                Searching Tier Nodes
              </h3>
              <p className="font-mono text-[9px] text-void-400 uppercase tracking-[0.25em] mt-1.5 max-w-sm">
                Scanning WebSocket clusters for active operators in range [1350 - 1500 ELO]
              </p>

              {/* Matching Status Logs overlay */}
              <div className="mt-8 max-w-md w-full glass-panel border-void-900 bg-void-950/90 p-4 font-mono text-[9px] leading-relaxed text-left text-void-400 select-text">
                <div className="flex items-center gap-2 border-b border-void-900 pb-2 mb-2 font-bold text-void-200">
                  <span className="size-1.5 rounded-full bg-neon-cyan animate-ping" />
                  <span>Connection Console Streams</span>
                </div>
                <div className="space-y-1">
                  <div>[SOCKET] Connected to DevBattle Core Master Cluster</div>
                  <div>[SOCKET] Queue token verified successfully.</div>
                  <div className="text-neon-cyan animate-pulse">[QUEUE] Searching opponent nodes...</div>
                </div>
              </div>
            </motion.div>
          ) : (
            /* Active Coding Battle Arena */
            <motion.div
              key="active-battle-screen"
              variants={pageTransition}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="absolute inset-0 flex flex-col gap-4 h-full"
            >
              {/* Double-column Work Split view */}
              <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-4">
                {/* Left Side: Problem specifications */}
                <div className="lg:col-span-5 min-h-0">
                  <ProblemPanel />
                </div>

                {/* Right Side: Monaco coding space */}
                <div className="lg:col-span-7 min-h-0">
                  <EditorPanel />
                </div>
              </div>

              {/* Bottom Row widgets: Competitor Telemetries, Replay, and Terminal Log */}
              <div className="grid grid-cols-1 xl:grid-cols-4 gap-4 shrink-0">
                <div className="xl:col-span-1">
                  <LiveOpponentTracker />
                </div>
                <div className="xl:col-span-1">
                  <BattleReplayPanel
                    replayEvents={replayEvents}
                    replayIndex={replayIndex}
                    replayActive={replayActive}
                    onJump={setReplayIndex}
                    onToggle={() => setReplayActive((open) => !open)}
                    onReset={() => {
                      setReplayActive(false)
                      setReplayIndex(0)
                    }}
                  />
                </div>
                <div className="xl:col-span-2">
                  <ConsolePanel />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Futuristic Victory/Defeat Results Modal */}
      <AnimatePresence>
        {status === 'completed' && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
            <motion.div
              variants={fadeOverlay}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="absolute inset-0"
            />
            
            <motion.div
              variants={scaleIn}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="glass-panel border-void-800 bg-void-950/95 max-w-lg w-full p-6 md:p-8 text-center relative overflow-hidden shadow-2xl"
            >
              {/* Cyber laser grids decoration */}
              <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-transparent via-neon-cyan/40 to-transparent" />
              
              <div className={`mx-auto flex size-14 items-center justify-center rounded-2xl border text-2xl font-bold mb-5 ${
                battleOutcome === 'win'
                  ? 'border-neon-green/30 bg-neon-green/10 text-neon-green shadow-[0_0_15px_rgba(52,211,153,0.2)] animate-pulse'
                  : 'border-neon-pink/30 bg-neon-pink/10 text-neon-pink shadow-[0_0_15px_rgba(244,114,182,0.2)] animate-pulse'
              }`}>
                {battleOutcome === 'win' ? '🏆' : '☠️'}
              </div>

              <h2 className={`heading-section ${
                battleOutcome === 'win' ? 'text-neon-green' : 'text-neon-pink'
              }`}>
                {battleOutcome === 'win' ? 'VICTORY ACQUIRED' : 'CRITICAL DEFEAT'}
              </h2>
              
              <p className="font-mono text-[9px] text-void-400 uppercase tracking-[0.25em] mt-1.5">
                {battleOutcome === 'win' ? 'securing tier node control' : 'binary failure exception'}
              </p>

              {/* Combat statistics contrast */}
              <div className="my-6 grid grid-cols-2 gap-4 border-t border-b border-void-850 py-5">
                <div className="border-r border-void-850/50 pr-2 text-center">
                  <span className="font-mono text-[8px] uppercase tracking-wider text-void-500 block">ELO Adjustment</span>
                  <span className={`font-display text-xl font-bold mt-1.5 block leading-none ${
                    eloDelta > 0 ? 'text-neon-green' : 'text-neon-pink'
                  }`}>
                    {eloDelta > 0 ? `+${eloDelta}` : eloDelta} ELO
                  </span>
                  <span className="font-mono text-[8px] text-void-450 mt-1 uppercase tracking-widest block">
                    Current Rating: {1420 + eloDelta}
                  </span>
                </div>

                <div className="pl-2 text-center">
                  <span className="font-mono text-[8px] uppercase tracking-wider text-void-500 block">Solve Speed</span>
                  <span className="font-display text-xl font-bold text-neon-cyan mt-1.5 block leading-none">
                    {speedMinutes}m {speedSeconds}s
                  </span>
                  <span className="font-mono text-[8px] text-void-450 mt-1 uppercase tracking-widest block">
                    Opponent: {opponent?.name || 'enemy'}
                  </span>
                </div>
              </div>

              {/* Actions Button */}
              <div className="flex flex-col sm:flex-row gap-3 items-center justify-center">
                <Link
                  to={ROUTES.DASHBOARD}
                  className="w-full sm:w-auto font-display text-[10px] font-bold uppercase tracking-wider px-5 py-2.5 rounded bg-void-900 border border-void-800 text-void-200 hover:border-void-700 hover:text-void-50 transition-colors"
                >
                  Return Command Hub
                </Link>
                
                <button
                  onClick={() => startMatchmaking('cyber-arena-' + Math.round(100 + Math.random() * 800))}
                  className="w-full sm:w-auto font-display text-[10px] font-bold uppercase tracking-wider px-5 py-2.5 rounded bg-neon-cyan border border-neon-cyan/80 text-void-950 hover:bg-white hover:border-white hover:shadow-[0_0_20px_rgba(0,240,255,0.35)] transition-all duration-300"
                >
                  Find Another Match
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
export default BattlePage;
