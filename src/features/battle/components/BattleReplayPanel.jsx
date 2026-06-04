import { motion } from 'framer-motion'

export function BattleReplayPanel({ replayEvents, replayIndex, replayActive, onJump, onToggle, onReset }) {
  const currentEvent = replayEvents[replayIndex]
  const visibleEvents = replayEvents.slice(Math.max(replayEvents.length - 4, 0))

  return (
    <div className="glass-panel border-void-800/80 bg-void-950/30 p-4 h-full flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="font-display text-[10px] uppercase tracking-[0.24em] text-void-300">Battle Replay</p>
            <h3 className="font-display text-sm font-semibold text-void-100 mt-2">Cinematic Review</h3>
          </div>
          <span className="rounded-full bg-neon-cyan/10 px-2 py-1 text-[8px] uppercase tracking-[0.3em] text-neon-cyan">
            Premium
          </span>
        </div>

        <div className="space-y-3">
          {visibleEvents.map((event) => {
            const isActive = replayIndex === replayEvents.indexOf(event)
            return (
              <motion.button
                key={event.id}
                type="button"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => onJump(replayEvents.indexOf(event))}
                className={`w-full rounded-2xl border px-3 py-3 text-left text-[11px] transition-all duration-200 ${
                  isActive ? 'border-neon-cyan bg-neon-cyan/10 text-void-100 shadow-[0_0_20px_rgba(0,240,255,0.14)]' : 'border-void-800 bg-void-900 text-void-300 hover:border-neon-cyan/20'
                }`}
              >
                <p className="font-mono uppercase tracking-[0.2em] text-void-400">{event.label}</p>
                <p className="mt-1 text-[10px] leading-snug text-void-200">{event.summary}</p>
              </motion.button>
            )
          })}
        </div>
      </div>

      <div className="mt-4 rounded-2xl border border-void-800 bg-void-950/70 p-4">
        <div className="flex items-center justify-between font-mono uppercase tracking-[0.2em] text-void-400 text-[9px] mb-3">
          <span>Current Step</span>
          <span>{replayEvents.length ? `${replayIndex + 1}/${replayEvents.length}` : '0/0'}</span>
        </div>
        <div className="min-h-[4rem] text-[11px] leading-relaxed text-void-300">
          {currentEvent ? currentEvent.detail : 'Launch replay to see the battle timeline.'}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onToggle}
            className="rounded-xl border border-neon-cyan px-3 py-2 text-[10px] uppercase tracking-[0.24em] text-neon-cyan transition-all duration-200 hover:bg-neon-cyan/10"
          >
            {replayActive ? 'Pause' : 'Play'}
          </button>
          <button
            type="button"
            onClick={onReset}
            className="rounded-xl border border-void-700 px-3 py-2 text-[10px] uppercase tracking-[0.24em] text-void-200 transition-all duration-200 hover:border-neon-cyan/20 hover:text-neon-cyan"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  )
}
