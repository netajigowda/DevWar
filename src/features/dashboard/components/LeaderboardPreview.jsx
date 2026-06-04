import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { leaderboardWeekly, leaderboardAllTime, profileStats } from '../data/battlesData'
import { DashboardCard } from './DashboardCard'

export function LeaderboardPreview() {
  const [timeframe, setTimeframe] = useState('weekly')

  const activeLeaderboard = timeframe === 'weekly' ? leaderboardWeekly : leaderboardAllTime

  // Current user targets
  const { elo, globalRank } = profileStats
  const targetElo = 1500
  const eloProgressPercent = Math.min(100, Math.round((elo / targetElo) * 100))
  const remainingElo = targetElo - elo

  const RankBadge = ({ rank }) => {
    if (rank === 1) {
      return (
        <span className="flex size-6 items-center justify-center rounded bg-amber-500/10 border border-amber-500/30 text-[10px] font-bold text-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.15)] animate-pulse-glow">
          👑
        </span>
      )
    }
    if (rank === 2) {
      return (
        <span className="flex size-6 items-center justify-center rounded bg-slate-350/15 border border-slate-400/30 text-[10px] font-bold text-slate-300">
          🥈
        </span>
      )
    }
    if (rank === 3) {
      return (
        <span className="flex size-6 items-center justify-center rounded bg-amber-700/15 border border-amber-800/30 text-[10px] font-bold text-amber-600">
          🥉
        </span>
      )
    }
    return (
      <span className="flex size-6 items-center justify-center rounded border border-void-800 bg-void-950 font-mono text-[9px] text-void-400">
        #{rank}
      </span>
    )
  }

  return (
    <DashboardCard title="Leaderboard" subtitle="Competitive Ranks" noPadding>
      {/* Timeframe switch slider */}
      <div className="flex border-b border-border-subtle/50 px-5 py-3 select-none">
        <div className="flex w-full rounded-lg bg-void-950 p-1 border border-void-800/80">
          <button
            onClick={() => setTimeframe('weekly')}
            className={`relative flex-1 py-1.5 font-display text-[10px] font-bold uppercase tracking-wider transition-colors duration-200 ${
              timeframe === 'weekly' ? 'text-neon-cyan' : 'text-void-400 hover:text-void-200'
            }`}
          >
            <span className="relative z-10">Weekly Arena</span>
            {timeframe === 'weekly' && (
              <motion.div
                layoutId="leaderboardTimeframe"
                className="absolute inset-0 rounded-md bg-void-900 border border-neon-cyan/20 shadow-[0_0_10px_rgba(0,240,255,0.06)]"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}
          </button>
          <button
            onClick={() => setTimeframe('alltime')}
            className={`relative flex-1 py-1.5 font-display text-[10px] font-bold uppercase tracking-wider transition-colors duration-200 ${
              timeframe === 'alltime' ? 'text-neon-cyan' : 'text-void-400 hover:text-void-200'
            }`}
          >
            <span className="relative z-10">All-Time Legends</span>
            {timeframe === 'alltime' && (
              <motion.div
                layoutId="leaderboardTimeframe"
                className="absolute inset-0 rounded-md bg-void-900 border border-neon-cyan/20 shadow-[0_0_10px_rgba(0,240,255,0.06)]"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}
          </button>
        </div>
      </div>

      {/* Leaderboard Lists */}
      <div className="px-5 py-4 space-y-3">
        <AnimatePresence mode="popLayout">
          {activeLeaderboard.map((player) => {
            const isTop3 = player.rank <= 3
            return (
              <motion.div
                key={player.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className={`flex items-center justify-between rounded-xl border p-3 transition-all duration-300 ${
                  isTop3
                    ? player.rank === 1
                      ? 'border-amber-500/25 bg-amber-500/2 hover:bg-amber-500/5 hover:border-amber-500/40 shadow-[0_0_12px_rgba(245,158,11,0.03)]'
                      : 'border-void-800 bg-void-900/10 hover:bg-void-900/30'
                    : 'border-void-900/60 bg-transparent hover:bg-void-900/10'
                }`}
              >
                <div className="flex items-center gap-3">
                  {/* Rank badge */}
                  <RankBadge rank={player.rank} />

                  {/* Avatar image */}
                  <div className="relative size-8 shrink-0 overflow-hidden rounded-full border border-void-700 bg-void-950">
                    <img src={player.avatar} alt={player.name} className="size-full object-cover" />
                  </div>

                  {/* Player Name and Tech title */}
                  <div>
                    <h5 className={`font-display text-xs font-semibold uppercase tracking-wide leading-none ${
                      player.rank === 1 ? 'text-gradient' : 'text-void-100'
                    }`}>
                      {player.name}
                    </h5>
                    <p className="mt-1 font-mono text-[8px] text-void-500 uppercase tracking-widest leading-none">
                      {player.title} · {player.preferredLang}
                    </p>
                  </div>
                </div>

                {/* Right: ELO score & Win Rate */}
                <div className="text-right">
                  <span className="font-display text-xs font-bold text-void-100 leading-none">
                    {player.elo}
                  </span>
                  <p className="mt-1 font-mono text-[8px] text-neon-green font-medium leading-none">
                    {player.winRate} W/R
                  </p>
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>

      {/* Active User Highlight card & ELO progression track */}
      <div className="border-t border-border-subtle/50 bg-void-950/40 p-5">
        <div className="flex items-center justify-between rounded-xl border border-neon-cyan/20 bg-neon-cyan/5 p-3.5 shadow-[0_0_12px_rgba(0,240,255,0.02)]">
          <div className="flex items-center gap-3">
            {/* Rank circle badge */}
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-neon-cyan/40 bg-void-900 font-display text-xs font-bold text-neon-cyan shadow-[var(--shadow-glow-cyan)] animate-pulse">
              #{globalRank}
            </span>
            <div>
              <h5 className="font-display text-xs font-bold uppercase tracking-wider text-void-100">
                You (Elite Ranger)
              </h5>
              <p className="mt-1 font-mono text-[8px] text-void-450 uppercase tracking-widest leading-none">
                Season goal: Master
              </p>
            </div>
          </div>

          <div className="text-right">
            <span className="font-display text-sm font-bold text-neon-cyan leading-none">{elo}</span>
            <p className="mt-1 font-mono text-[8px] text-void-400 uppercase tracking-widest leading-none">
              Current ELO
            </p>
          </div>
        </div>

        {/* ELO Target meter */}
        <div className="mt-4">
          <div className="flex items-center justify-between font-mono text-[9px] text-void-400 mb-1.5 leading-none">
            <span>Next Tier: Master</span>
            <span>
              {remainingElo} ELO needed
            </span>
          </div>
          {/* Progress bar */}
          <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-void-900 border border-void-850">
            <motion.div
              className="absolute left-0 top-0 h-full bg-neon-cyan shadow-[var(--shadow-glow-cyan)]"
              initial={{ width: 0 }}
              animate={{ width: `${eloProgressPercent}%` }}
              transition={{ duration: 1.2, ease: 'easeOut', delay: 0.1 }}
            />
          </div>
        </div>
      </div>
    </DashboardCard>
  )
}
