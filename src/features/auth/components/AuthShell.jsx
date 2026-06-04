import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ROUTES } from '@/constants'
import { Particles } from '@/components/landing/Particles'
import { GradientOrbs } from '@/components/landing/GradientOrbs'
import { fadeUp } from '@/animations/motion'

export function AuthShell({ children, title, subtitle }) {
  return (
    <div className="relative flex min-h-dvh flex-col overflow-hidden">
      <Particles />
      <GradientOrbs />

      <header className="relative z-10 border-b border-border-subtle bg-void-950/60 backdrop-blur-xl">
        <div className="container-app flex h-16 items-center justify-between">
          <Link to={ROUTES.HOME} className="flex items-center gap-2.5">
            <span className="size-2 rounded-full bg-neon-cyan shadow-[var(--shadow-glow-cyan)]" />
            <span className="font-display text-sm font-bold tracking-[0.2em] text-gradient">
              DEVBATTLE
            </span>
          </Link>
          <Link
            to={ROUTES.HOME}
            className="font-mono text-[10px] uppercase tracking-[0.2em] text-void-400 hover:text-neon-cyan transition-colors"
          >
            ← Back to site
          </Link>
        </div>
      </header>

      <main className="relative z-10 flex flex-1 items-center justify-center px-4 py-10 sm:py-16">
        <div className="w-full max-w-md">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={0}
            className="mb-8 text-center"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-neon-purple mb-3">
              Secure access
            </p>
            <h1 className="font-display text-2xl font-bold uppercase tracking-widest text-void-50 sm:text-3xl">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-3 font-body text-void-300">{subtitle}</p>
            )}
          </motion.div>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={0.1}
          >
            {children}
          </motion.div>
        </div>
      </main>
    </div>
  )
}
