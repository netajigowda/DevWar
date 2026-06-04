import { motion, useReducedMotion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '@/constants'
import { Button } from '@/components/ui/Button'
import { fadeUp } from '@/animations/motion'
import { BattlePreview } from './BattlePreview'

const badges = ['Live 1v1', 'ELO Ranked', '50+ Languages']

export function Hero() {
  const reduced = useReducedMotion()
  const navigate = useNavigate()

  return (
    <section className="relative overflow-hidden pt-8 pb-16 md:pt-12 md:pb-24 lg:pb-32">
      <div className="container-app relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <motion.div
              custom={0}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="mb-6 flex flex-wrap gap-2"
            >
              {badges.map((badge) => (
                <span
                  key={badge}
                  className="glass-chip font-mono text-[10px] uppercase tracking-[0.2em] text-neon-cyan"
                >
                  {badge}
                </span>
              ))}
            </motion.div>

            <motion.p
              custom={0.05}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="font-mono text-xs uppercase tracking-[0.35em] text-neon-purple mb-4"
            >
              The arena for developers
            </motion.p>

            <motion.h1
              custom={0.1}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="heading-hero mb-6"
            >
              <span className="block text-void-50">Code.</span>
              <span className="block text-gradient">Compete.</span>
              <span className="block text-void-50">Conquer.</span>
            </motion.h1>

            <motion.p
              custom={0.2}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="max-w-xl text-lg text-void-200 font-body leading-relaxed md:text-xl"
            >
              DevBattle pits you against elite developers in real-time coding duels.
              Solve algorithmic challenges, climb the global leaderboard, and prove
              you belong at the top.
            </motion.p>

            <motion.div
              custom={0.3}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="mt-10 flex flex-wrap gap-4"
            >
              <Button
                size="lg"
                className="glow-btn-cyan"
                onClick={() => navigate(ROUTES.SIGNUP)}
              >
                Enter the Arena
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => navigate(ROUTES.LOGIN)}
              >
                Sign in
              </Button>
            </motion.div>

            <motion.div
              custom={0.4}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="mt-10 flex items-center gap-6"
            >
              <div className="flex -space-x-3">
                {['#00f0ff', '#a855f7', '#f472b6', '#34d399'].map((color, i) => (
                  <div
                    key={color}
                    className="flex size-9 items-center justify-center rounded-full border-2 border-void-950 font-mono text-[10px] font-bold"
                    style={{ backgroundColor: `${color}22`, color, zIndex: 4 - i }}
                  >
                    {String.fromCharCode(65 + i)}
                  </div>
                ))}
              </div>
              <p className="font-body text-sm text-void-300">
                <span className="text-neon-cyan font-semibold">12,400+</span> devs
                battling right now
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={
              reduced
                ? { opacity: 1, x: 0 }
                : { opacity: 1, x: 0, y: [-8, 8, -8] }
            }
            transition={
              reduced
                ? { duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }
                : {
                    opacity: { duration: 0.8, delay: 0.25 },
                    x: { duration: 0.8, delay: 0.25 },
                    y: { duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 },
                  }
            }
            className="relative"
          >
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-neon-cyan/20 via-transparent to-neon-purple/20 blur-2xl" />
            <BattlePreview />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
