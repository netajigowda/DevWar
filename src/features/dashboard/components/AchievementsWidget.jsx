import { motion } from 'framer-motion'
import { achievementsData } from '../data/battlesData'
import { DashboardCard } from './DashboardCard'
import { staggerItem } from '@/animations/motion'

export function AchievementsWidget() {
  return (
    <DashboardCard title="Achievements" subtitle="Combat trophies" className="h-full">
      <div className="space-y-4">
        {achievementsData.map((ach) => (
          <motion.div
            key={ach.id}
            variants={staggerItem}
            className={`group relative flex items-start gap-4 rounded-xl border p-3.5 transition-all duration-300 ${
              ach.unlocked
                ? 'border-border bg-void-900/40 hover:bg-void-900/60 hover:shadow-[0_0_15px_rgba(0,240,255,0.05)]'
                : 'border-void-800/70 bg-void-950/20 opacity-60 hover:opacity-80'
            }`}
          >
            {/* Holographic backdrop lines */}
            <div className="absolute right-0 top-0 size-16 bg-radial from-neon-cyan/2 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

            {/* Achievement Icon Circle */}
            <div
              className={`flex size-11 shrink-0 items-center justify-center rounded-xl border text-lg font-bold transition-transform duration-300 group-hover:scale-105 ${
                ach.unlocked
                  ? ach.id === 'ach-001'
                    ? 'border-neon-cyan/40 bg-neon-cyan/10 text-neon-cyan shadow-[0_0_10px_rgba(0,240,255,0.2)] animate-pulse-glow'
                    : 'border-neon-green/40 bg-neon-green/10 text-neon-green shadow-[0_0_10px_rgba(52,211,153,0.2)]'
                  : 'border-void-700 bg-void-900 text-void-500'
              }`}
            >
              {ach.unlocked ? (
                <span>{ach.icon}</span>
              ) : (
                <svg className="size-4 text-void-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
                </svg>
              )}
            </div>

            {/* Achievement Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <h4
                  className={`font-display text-xs font-semibold uppercase tracking-wider ${
                    ach.unlocked ? 'text-void-100 group-hover:text-neon-cyan' : 'text-void-400'
                  }`}
                >
                  {ach.name}
                </h4>
                {ach.unlocked && (
                  <span className="font-mono text-[8px] uppercase tracking-widest text-neon-green border border-neon-green/20 bg-neon-green/5 px-1.5 py-0.5 rounded">
                    Unlocked
                  </span>
                )}
              </div>
              <p className="mt-1 font-body text-xs text-void-300 leading-tight">
                {ach.description}
              </p>

              {/* Progress Bar for Locked or unlock status */}
              <div className="mt-3">
                <div className="flex items-center justify-between font-mono text-[8px] text-void-500 mb-1 leading-none">
                  <span>Progress</span>
                  <span>{ach.progress}%</span>
                </div>
                <div className="h-1 w-full bg-void-850 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-1000 ${
                      ach.unlocked ? 'bg-neon-cyan' : 'bg-void-600'
                    }`}
                    style={{ width: `${ach.progress}%` }}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </DashboardCard>
  )
}
