import { motion } from 'framer-motion'
import { cn } from '@/utils'
import { staggerContainer } from '@/animations/motion'

export function DashboardContent({ children, className }) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className={cn('mx-auto max-w-6xl space-y-6 md:space-y-8', className)}
    >
      {children}
    </motion.div>
  )
}
