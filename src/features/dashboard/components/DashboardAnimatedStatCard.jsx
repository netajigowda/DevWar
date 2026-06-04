import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { fadeUp } from '@/animations/motion'
import { useCountUp } from '@/hooks/useCountUp'
import { cn } from '@/utils'
import { DashboardCard } from './DashboardCard'

function AnimatedStatValue({
  value,
  prefix = '',
  suffix = '',
  decimals = 0,
  delay = 0,
  active,
  className,
}) {
  const [started, setStarted] = useState(false)

  useEffect(() => {
    if (!active) return undefined
    const timer = setTimeout(() => setStarted(true), delay)
    return () => clearTimeout(timer)
  }, [active, delay])

  const displayed = useCountUp(value, {
    active: started,
    duration: 1600,
    decimals,
  })

  return (
    <p className={cn('font-display text-3xl font-bold tracking-wide tabular-nums', className)}>
      {prefix}
      {displayed}
      {suffix}
    </p>
  )
}

export function DashboardAnimatedStatCard({
  label,
  value,
  prefix = '',
  suffix = '',
  decimals = 0,
  change,
  accent = 'text-neon-cyan',
  index = 0,
  chart,
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <motion.div ref={ref} variants={fadeUp} custom={index + 1}>
      <DashboardCard noPadding className="p-5" glow>
        <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-void-500 mb-3">
          {label}
        </p>

        <div className="flex items-end justify-between gap-3">
          <div className="min-w-0 shrink-0">
            <AnimatedStatValue
              value={value}
              prefix={prefix}
              suffix={suffix}
              decimals={decimals}
              delay={index * 120}
              active={inView}
              className={accent}
            />
            {change && <p className="mt-1 font-body text-sm text-void-400">{change}</p>}
          </div>

          <div className="h-[72px] w-[88px] shrink-0 opacity-90 sm:w-[96px]">
            {chart?.(inView)}
          </div>
        </div>
      </DashboardCard>
    </motion.div>
  )
}
