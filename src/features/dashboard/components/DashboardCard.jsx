import { motion } from 'framer-motion'
import { cn } from '@/utils'
import { staggerItem } from '@/animations/motion'

export function DashboardCard({
  title,
  subtitle,
  children,
  className,
  glow = false,
  noPadding = false,
}) {
  return (
    <motion.div
      variants={staggerItem}
      className={cn(
        'glass-panel neon-border-glow relative overflow-hidden',
        glow && 'hover:shadow-[var(--shadow-glow-cyan)] transition-shadow duration-300',
        className,
      )}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon-cyan/30 to-transparent" />
      {(title || subtitle) && (
        <div className="border-b border-border-subtle px-5 py-4">
          {subtitle && (
            <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-void-500 mb-1">
              {subtitle}
            </p>
          )}
          {title && (
            <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-void-100">
              {title}
            </h3>
          )}
        </div>
      )}
      <div className={cn(!noPadding && 'p-5')}>{children}</div>
    </motion.div>
  )
}
