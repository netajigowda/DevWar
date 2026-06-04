import { motion } from 'framer-motion'
import { cn } from '@/utils'

const playerA = [
  { n: 1, code: 'function solve(nums) {', hl: false },
  { n: 2, code: '  const map = new Map();', hl: false },
  { n: 3, code: '  for (let i = 0; i < nums.length; i++) {', hl: true },
  { n: 4, code: '    const diff = target - nums[i];', hl: true },
  { n: 5, code: '    if (map.has(diff)) return [map.get(diff), i];', hl: false },
  { n: 6, code: '    map.set(nums[i], i);', hl: false },
  { n: 7, code: '  }', hl: false },
]

const playerB = [
  { n: 1, code: 'def two_sum(nums, target):', hl: false },
  { n: 2, code: '    seen = {}', hl: false },
  { n: 3, code: '    for i, n in enumerate(nums):', hl: true },
  { n: 4, code: '        if target - n in seen:', hl: true },
  { n: 5, code: '            return [seen[target-n], i]', hl: false },
  { n: 6, code: '        seen[n] = i', hl: false },
]

function CodePane({ name, lang, score, lines, accent, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className="flex flex-1 flex-col overflow-hidden rounded-xl border border-border-subtle bg-void-950/80"
    >
      <div className="flex items-center justify-between border-b border-border-subtle px-3 py-2">
        <div className="flex items-center gap-2">
          <span className={cn('size-2 rounded-full', accent)} />
          <span className="font-mono text-[10px] text-void-300">{name}</span>
        </div>
        <span className="font-mono text-[10px] text-void-400">{lang}</span>
      </div>
      <div className="flex items-center justify-between px-3 py-1.5 bg-void-900/60">
        <span className="font-display text-lg font-bold text-void-50">{score}</span>
        <span className="font-mono text-[9px] uppercase tracking-wider text-void-500">pts</span>
      </div>
      <pre className="flex-1 overflow-hidden p-2 font-mono text-[10px] leading-relaxed sm:text-[11px]">
        {lines.map((line) => (
          <div
            key={line.n}
            className={cn(
              'flex gap-2 rounded px-1',
              line.hl && 'bg-neon-cyan/10 text-neon-cyan',
            )}
          >
            <span className="w-4 shrink-0 text-right text-void-600">{line.n}</span>
            <code className="text-void-200">{line.code}</code>
          </div>
        ))}
      </pre>
    </motion.div>
  )
}

export function BattlePreview() {
  return (
    <div className="glass-panel-strong neon-border-glow relative overflow-hidden p-1 sm:p-1.5">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon-cyan/60 to-transparent" />

      <div className="flex items-center justify-between gap-2 border-b border-border-subtle px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-neon-green opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-neon-green" />
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neon-green">
            Live Battle
          </span>
        </div>
        <motion.span
          className="font-display text-xl font-bold tabular-nums text-neon-cyan"
          animate={{ opacity: [1, 0.6, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
        >
          02:47
        </motion.span>
        <span className="font-mono text-[10px] text-void-400">Two Sum · Hard</span>
      </div>

      <div className="flex gap-1 p-2 sm:gap-1.5 sm:p-3">
        <CodePane
          name="cyber_nova"
          lang="JavaScript"
          score={847}
          lines={playerA}
          accent="bg-neon-cyan"
          delay={0.35}
        />
        <div className="flex flex-col items-center justify-center px-1">
          <span className="font-display text-xs font-bold text-neon-purple">VS</span>
        </div>
        <CodePane
          name="byte_reaper"
          lang="Python"
          score={812}
          lines={playerB}
          accent="bg-neon-purple"
          delay={0.45}
        />
      </div>

      <div className="flex items-center justify-between border-t border-border-subtle px-4 py-2.5">
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-void-800 mr-4">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-neon-cyan to-neon-purple"
            initial={{ width: '0%' }}
            animate={{ width: '68%' }}
            transition={{ duration: 1.2, delay: 0.6, ease: 'easeOut' }}
          />
        </div>
        <span className="font-mono text-[10px] text-void-400">Test 4/6 passed</span>
      </div>
    </div>
  )
}
