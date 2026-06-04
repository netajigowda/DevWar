import { motion, useReducedMotion } from 'framer-motion'
import { glowPulse } from '@/animations/motion'

export function GradientOrbs() {
  const reduced = useReducedMotion()

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      <motion.div
        className="absolute -top-32 left-1/4 h-[520px] w-[520px] rounded-full bg-neon-purple/20 blur-[120px]"
        variants={glowPulse}
        animate={reduced ? undefined : 'animate'}
      />
      <motion.div
        className="absolute top-1/3 -right-24 h-[400px] w-[400px] rounded-full bg-neon-cyan/15 blur-[100px]"
        variants={glowPulse}
        animate={reduced ? undefined : 'animate'}
        transition={{ delay: 1.5 }}
      />
      <motion.div
        className="absolute bottom-0 left-1/2 h-[360px] w-[600px] -translate-x-1/2 rounded-full bg-neon-pink/10 blur-[100px]"
        variants={glowPulse}
        animate={reduced ? undefined : 'animate'}
        transition={{ delay: 0.8 }}
      />
    </div>
  )
}
