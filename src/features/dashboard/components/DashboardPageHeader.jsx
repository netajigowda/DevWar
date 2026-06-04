import { motion } from 'framer-motion'
import { fadeUp } from '@/animations/motion'

export function DashboardPageHeader({
  badge = 'Session active',
  title,
  subtitle,
  badgeClassName = 'text-neon-green',
}) {
  return (
    <motion.div variants={fadeUp} custom={0}>
      {badge && (
        <p className={`font-mono text-[10px] uppercase tracking-[0.3em] mb-2 ${badgeClassName}`}>
          {badge}
        </p>
      )}
      {title && <h2 className="heading-section text-void-50 mb-1">{title}</h2>}
      {subtitle && <p className="font-body text-void-300">{subtitle}</p>}
    </motion.div>
  )
}
