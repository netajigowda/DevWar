import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '@/constants'
import { Button } from '@/components/ui/Button'
import { fadeUp, scaleIn } from '@/animations/motion'

export function CTA() {
  const navigate = useNavigate()
  return (
    <section id="cta" className="relative py-section">
      <div className="container-app">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={scaleIn}
          custom={0}
          className="relative overflow-hidden rounded-3xl"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/20 via-void-900 to-neon-purple/25" />
          <div className="absolute inset-0 grid-bg opacity-30" />
          <div className="absolute -top-24 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-neon-cyan/30 blur-[80px]" />

          <div className="glass-panel-strong relative border-neon-cyan/30 px-6 py-14 text-center sm:px-12 sm:py-20">
            <motion.p
              variants={fadeUp}
              custom={0.1}
              className="font-mono text-xs uppercase tracking-[0.35em] text-neon-cyan mb-4"
            >
              Ready to fight?
            </motion.p>
            <motion.h2
              variants={fadeUp}
              custom={0.15}
              className="heading-section mx-auto max-w-3xl text-void-50 mb-5"
            >
              Your first battle is <span className="text-gradient">one click away</span>
            </motion.h2>
            <motion.p
              variants={fadeUp}
              custom={0.2}
              className="mx-auto max-w-xl font-body text-lg text-void-200 mb-10"
            >
              Join free. No credit card. Start with placement matches and earn your
              rank in under five minutes.
            </motion.p>
            <motion.div
              variants={fadeUp}
              custom={0.25}
              className="flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <Button
                size="lg"
                className="glow-btn-cyan min-w-[200px]"
                onClick={() => navigate(ROUTES.SIGNUP)}
              >
                Create Free Account
              </Button>
              <Button
                variant="ghost"
                size="lg"
                className="min-w-[200px]"
                onClick={() => navigate(ROUTES.LOGIN)}
              >
                Sign in
              </Button>
            </motion.div>
            <motion.p
              variants={fadeUp}
              custom={0.3}
              className="mt-8 font-mono text-[10px] uppercase tracking-[0.2em] text-void-500"
            >
              Trusted by teams at Google · Meta · Stripe · GitHub
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
