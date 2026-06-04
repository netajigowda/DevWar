import { motion } from 'framer-motion'
import { fadeUp } from '@/animations/motion'
import { cn } from '@/utils'
import { DashboardCard } from './DashboardCard'

export function DashboardStatCard({ label, value, change, accent = 'text-neon-cyan', index = 0 }) {
  return (
    <motion.div variants={fadeUp} custom={index + 1}>
      <DashboardCard noPadding className="p-5" glow>
        <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-void-500 mb-2">
          {label}
        </p>
        <p className={cn('font-display text-3xl font-bold tracking-wide', accent)}>{value}</p>
        {change && <p className="mt-1 font-body text-sm text-void-400">{change}</p>}
      </DashboardCard>
    </motion.div>
  )
}
