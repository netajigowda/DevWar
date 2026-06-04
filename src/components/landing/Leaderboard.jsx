import { motion } from 'framer-motion'
import { fadeUp, staggerContainer, staggerItem } from '@/animations/motion'
import { cn } from '@/utils'

const leaders = [
  { rank: 1, name: 'cyber_nova', elo: 2847, wins: 892, lang: 'TS', trend: '+12' },
  { rank: 2, name: 'null_pointer', elo: 2791, wins: 834, lang: 'Rust', trend: '+8' },
  { rank: 3, name: 'byte_reaper', elo: 2756, wins: 801, lang: 'Py', trend: '+5' },
  { rank: 4, name: 'stack_overflow', elo: 2712, wins: 778, lang: 'Go', trend: '-2' },
  { rank: 5, name: 'git_push_force', elo: 2689, wins: 756, lang: 'C++', trend: '+15' },
  { rank: 6, name: 'async_await', elo: 2654, wins: 721, lang: 'JS', trend: '+3' },
]

const rankStyles = {
  1: 'text-neon-cyan shadow-[0_0_12px_rgba(0,240,255,0.5)]',
  2: 'text-void-100',
  3: 'text-neon-purple',
}

export function Leaderboard() {
  return (
    <section id="leaderboard" className="relative py-section">
      <div className="container-app">
        <div className="grid items-start gap-10 lg:grid-cols-5 lg:gap-14">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={fadeUp}
            custom={0}
            className="lg:col-span-2"
          >
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-neon-cyan mb-3">
              Leaderboard
            </p>
            <h2 className="heading-section text-void-50 mb-5">
              Rise to <span className="text-gradient">Grandmaster</span>
            </h2>
            <p className="font-body text-lg text-void-300 leading-relaxed mb-8">
              Compete across seasonal divisions. Top 100 players earn exclusive
              badges, profile flair, and invitation to pro circuit events.
            </p>
            <ul className="space-y-3 font-body text-void-300">
              {['Weekly reset cups', 'Regional rankings', 'Pro circuit qualifiers'].map(
                (item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="size-1.5 rounded-full bg-neon-cyan" />
                    {item}
                  </li>
                ),
              )}
            </ul>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            className="lg:col-span-3"
          >
            <div className="glass-panel-strong neon-border-glow overflow-hidden">
              <div className="flex items-center justify-between border-b border-border-subtle px-5 py-4">
                <span className="font-display text-sm uppercase tracking-widest text-void-100">
                  Global Top 100
                </span>
                <span className="font-mono text-[10px] text-neon-green">Season 7 · Live</span>
              </div>

              <div className="hidden sm:grid grid-cols-[auto_1fr_auto_auto_auto] gap-4 px-5 py-2 font-mono text-[9px] uppercase tracking-[0.2em] text-void-500 border-b border-border-subtle">
                <span>Rank</span>
                <span>Player</span>
                <span className="text-right">ELO</span>
                <span className="text-right">Wins</span>
                <span className="text-right">Δ</span>
              </div>

              <motion.ul variants={staggerContainer} className="divide-y divide-border-subtle">
                {leaders.map((player) => (
                  <motion.li
                    key={player.name}
                    variants={staggerItem}
                    whileHover={{ backgroundColor: 'rgba(0, 240, 255, 0.04)' }}
                    className="grid grid-cols-[auto_1fr_auto] sm:grid-cols-[auto_1fr_auto_auto_auto] items-center gap-3 sm:gap-4 px-5 py-3.5 transition-colors"
                  >
                    <span
                      className={cn(
                        'font-display text-lg font-bold w-8',
                        rankStyles[player.rank] ?? 'text-void-400',
                      )}
                    >
                      #{player.rank}
                    </span>
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-void-800 font-mono text-[10px] font-bold text-neon-cyan"
                      >
                        {player.name.slice(0, 2).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate font-mono text-sm text-void-100">
                          {player.name}
                        </p>
                        <p className="font-mono text-[10px] text-void-500">{player.lang}</p>
                      </div>
                    </div>
                    <span className="font-display text-sm font-semibold text-neon-cyan sm:col-start-3">
                      {player.elo}
                    </span>
                    <span className="hidden sm:block text-right font-mono text-sm text-void-300">
                      {player.wins}
                    </span>
                    <span
                      className={cn(
                        'text-right font-mono text-xs',
                        player.trend.startsWith('+') ? 'text-neon-green' : 'text-neon-pink',
                      )}
                    >
                      {player.trend}
                    </span>
                  </motion.li>
                ))}
              </motion.ul>

              <div className="border-t border-border-subtle px-5 py-3 text-center">
                <button
                  type="button"
                  className="font-mono text-[10px] uppercase tracking-[0.25em] text-neon-cyan hover:text-neon-cyan-dim transition-colors"
                >
                  View full leaderboard →
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
