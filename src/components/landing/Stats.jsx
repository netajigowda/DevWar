import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useCountUp } from '@/hooks/useCountUp'
import { fadeUp, staggerContainer, staggerItem } from '@/animations/motion'

const stats = [
  { label: 'Active Developers', value: 12400, suffix: '+' },
  { label: 'Battles Fought', value: 2800000, suffix: '+', compact: true },
  { label: 'Problems Solved', value: 890000, suffix: '+', compact: true },
  { label: 'Countries', value: 142, suffix: '' },
]

function formatCompact(n) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(0)}K`
  return String(n)
}

function StatCard({ label, value, suffix, compact }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const display = useCountUp(value, { active: inView, duration: 2200 })

  const formatted = compact ? formatCompact(Number(display)) : display

  return (
    <motion.div
      ref={ref}
      variants={staggerItem}
      className="glass-panel neon-border-glow group relative overflow-hidden p-6 text-center transition-shadow duration-500 hover:shadow-[var(--shadow-glow-cyan)]"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-neon-cyan/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
      <p className="relative font-display text-3xl font-bold tabular-nums text-gradient sm:text-4xl md:text-5xl">
        {formatted}
        {suffix}
      </p>
      <p className="relative mt-2 font-mono text-[10px] uppercase tracking-[0.25em] text-void-400">
        {label}
      </p>
    </motion.div>
  )
}

export function Stats() {
  return (
    <section className="relative py-12 md:py-16">
      <div className="container-app">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={fadeUp}
          custom={0}
          className="mb-10 text-center"
        >
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-neon-purple mb-3">
            By the numbers
          </p>
          <h2 className="heading-section text-void-50">
            A global arena, <span className="text-gradient">unmatched scale</span>
          </h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
