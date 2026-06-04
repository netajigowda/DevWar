import { motion } from 'framer-motion'
import { profileStats } from '../data/battlesData'
import { staggerItem } from '@/animations/motion'

export function ProfileSummary({ displayName, avatarUrl }) {
  const {
    level,
    levelName,
    xpCurrent,
    xpNext,
    xpPercentage,
    elo,
    eloRankName,
    eloChangeToday,
    battlesTotal,
    wins,
    losses,
    winRate,
    activeStreak,
    globalRank,
    rankPercentile,
    seasonName,
  } = profileStats

  // SVG parameters for the circular XP progress bar around user's avatar
  const radius = 38
  const strokeWidth = 3
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (xpPercentage / 100) * circumference

  // Fallback avatar if user has none
  const finalAvatar = avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&h=120&fit=crop'

  return (
    <motion.div
      variants={staggerItem}
      className="glass-panel neon-border-glow relative overflow-hidden p-5 md:p-6"
    >
      {/* Laser line overlay at the top */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon-cyan/40 to-transparent" />
      
      {/* Cyber Grid pattern back-glow */}
      <div className="absolute right-0 top-0 -z-10 size-40 bg-radial from-neon-cyan/5 to-transparent blur-xl pointer-events-none" />

      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        {/* Profile Identity */}
        <div className="flex items-center gap-4">
          {/* Avatar with circular progress wheel */}
          <div className="relative flex size-24 shrink-0 items-center justify-center">
            {/* Animated SVG circular path */}
            <svg className="absolute size-full -rotate-90" viewBox="0 0 100 100">
              {/* Outer ring glow */}
              <circle
                cx="50"
                cy="50"
                r={radius}
                className="stroke-void-800"
                strokeWidth={strokeWidth}
                fill="none"
              />
              <motion.circle
                cx="50"
                cy="50"
                r={radius}
                className="stroke-neon-cyan"
                strokeWidth={strokeWidth}
                fill="none"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset }}
                transition={{ duration: 1.4, ease: 'easeOut', delay: 0.2 }}
                style={{ strokeLinecap: 'round' }}
              />
            </svg>

            {/* User image in the center */}
            <div className="size-[66px] overflow-hidden rounded-full border border-void-700 bg-void-950">
              <img
                src={finalAvatar}
                alt={displayName}
                className="size-full object-cover grayscale-20 hover:grayscale-0 transition-all duration-300"
              />
            </div>

            {/* Glowing level badge badge floating at bottom right */}
            <div className="absolute bottom-0 right-0 flex size-7 items-center justify-center rounded-full border border-neon-cyan/50 bg-void-900 font-display text-xs font-bold text-neon-cyan shadow-[var(--shadow-glow-cyan)]">
              {level}
            </div>
          </div>

          {/* Name & Competitive Tier details */}
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-void-500">
                {seasonName}
              </span>
              <span className="relative flex size-1.5">
                <span className="absolute size-full animate-ping rounded-full bg-neon-green opacity-75" />
                <span className="relative size-1.5 rounded-full bg-neon-green" />
              </span>
            </div>
            <h2 className="font-display text-xl font-bold uppercase tracking-wider text-void-50 mt-1">
              {displayName}
            </h2>
            <div className="mt-1.5 flex flex-wrap items-center gap-2 font-mono text-[10px]">
              <span className="text-neon-cyan font-bold uppercase tracking-widest">{levelName}</span>
              <span className="text-void-500">•</span>
              <span className="text-void-300">
                {xpCurrent} / {xpNext} XP
              </span>
            </div>
          </div>
        </div>

        {/* ELO Summary & Streak */}
        <div className="grid grid-cols-2 gap-4 border-t border-border-subtle/50 pt-4 sm:flex sm:border-0 sm:pt-0 sm:gap-6">
          {/* ELO Card */}
          <div className="glass-panel border-void-700/60 bg-void-900/30 px-4 py-2.5 min-w-[100px] text-center sm:text-left">
            <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-void-500">ELO Rating</p>
            <div className="flex items-baseline justify-center sm:justify-start gap-1 mt-0.5">
              <span className="font-display text-lg font-bold text-neon-purple leading-none">{elo}</span>
              <span className="font-mono text-[9px] text-neon-green font-semibold leading-none">
                {eloChangeToday}
              </span>
            </div>
            <p className="font-mono text-[8px] text-void-400 mt-1 uppercase tracking-widest">
              {eloRankName}
            </p>
          </div>

          {/* Global Rank Card */}
          <div className="glass-panel border-void-700/60 bg-void-900/30 px-4 py-2.5 min-w-[100px] text-center sm:text-left">
            <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-void-500">Global Rank</p>
            <div className="flex items-baseline justify-center sm:justify-start gap-1 mt-0.5">
              <span className="font-display text-lg font-bold text-neon-cyan leading-none">#{globalRank}</span>
            </div>
            <p className="font-mono text-[8px] text-void-400 mt-1 uppercase tracking-widest">
              {rankPercentile}
            </p>
          </div>

          {/* Streak Card */}
          <div className="glass-panel border-void-700/60 bg-void-900/30 px-4 py-2.5 min-w-[100px] text-center sm:text-left col-span-2 sm:col-span-1">
            <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-void-500">Active Streak</p>
            <div className="flex items-center justify-center sm:justify-start gap-1.5 mt-0.5">
              <span className="font-display text-lg font-bold text-neon-pink leading-none">{activeStreak} Days</span>
              <span className="text-base leading-none">🔥</span>
            </div>
            <p className="font-mono text-[8px] text-void-400 mt-1 uppercase tracking-widest">
              Keep the spark alive
            </p>
          </div>
        </div>
      </div>

      {/* Wins / Losses Ratio Meter */}
      <div className="mt-5 border-t border-border-subtle/50 pt-5">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between font-mono text-[10px] text-void-400">
          <div className="flex items-center gap-4">
            <div>
              Total Battles: <span className="font-bold text-void-100">{battlesTotal}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-neon-green" />
              Wins: <span className="font-bold text-neon-green">{wins}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-neon-pink" />
              Losses: <span className="font-bold text-neon-pink">{losses}</span>
            </div>
          </div>
          <div>
            Arena Win Ratio:{' '}
            <span className="font-display text-xs font-bold text-neon-green shadow-glow-green">
              {winRate}%
            </span>
          </div>
        </div>

        {/* Futuristic dual progress track */}
        <div className="relative mt-2 h-1.5 w-full overflow-hidden rounded-full bg-void-800">
          <motion.div
            className="absolute left-0 top-0 h-full bg-gradient-to-r from-neon-green/80 to-neon-green"
            initial={{ width: 0 }}
            animate={{ width: `${winRate}%` }}
            transition={{ duration: 1.2, ease: 'easeOut', delay: 0.1 }}
          />
          {/* Laser-glow overlay on dividing line */}
          <motion.div
            className="absolute h-full w-[2px] bg-white shadow-[0_0_8px_#fff]"
            style={{ left: `${winRate}%` }}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          />
        </div>
      </div>
    </motion.div>
  )
}
