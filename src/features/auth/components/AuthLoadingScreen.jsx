import { motion } from 'framer-motion'

export function AuthLoadingScreen({ message = 'Loading…' }) {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-void-950">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center gap-6"
      >
        <div className="relative size-14">
          <motion.span
            className="absolute inset-0 rounded-full border-2 border-neon-cyan/20"
            animate={{ rotate: 360 }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
          />
          <motion.span
            className="absolute inset-1 rounded-full border-2 border-t-neon-cyan border-r-transparent border-b-transparent border-l-transparent"
            animate={{ rotate: 360 }}
            transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
          />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="size-2 rounded-full bg-neon-cyan shadow-[var(--shadow-glow-cyan)]" />
          </span>
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-void-400">
          {message}
        </p>
      </motion.div>
    </div>
  )
}
