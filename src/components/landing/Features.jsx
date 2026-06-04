import { motion } from 'framer-motion'
import { fadeUp, staggerContainer, staggerItem } from '@/animations/motion'
import { cn } from '@/utils'

const features = [
  {
    icon: '⚔️',
    tag: 'COMBAT',
    title: 'Real-Time Duels',
    description:
      'Face opponents in synchronized 1v1 battles. Same problem, same clock — only skill decides the winner.',
    accent: 'from-neon-cyan/20 to-transparent',
  },
  {
    icon: '🧠',
    tag: 'INTEL',
    title: 'Adaptive Matchmaking',
    description:
      'ELO-based pairing ensures every fight is fair. Climb from Bronze to Grandmaster across seasonal ladders.',
    accent: 'from-neon-purple/20 to-transparent',
  },
  {
    icon: '⚡',
    tag: 'SPEED',
    title: 'Instant Execution',
    description:
      'Sub-50ms sandbox runs across 50+ languages. See test results the moment you hit submit.',
    accent: 'from-neon-pink/20 to-transparent',
  },
  {
    icon: '📊',
    tag: 'ANALYTICS',
    title: 'Deep Performance Insights',
    description:
      'Time complexity, memory usage, and code quality scores — dissect every battle with post-match replays.',
    accent: 'from-neon-green/20 to-transparent',
  },
  {
    icon: '🏆',
    tag: 'REWARDS',
    title: 'Tournaments & Prizes',
    description:
      'Weekly cups, sponsor challenges, and cash prize pools for top-ranked competitors worldwide.',
    accent: 'from-neon-cyan/20 to-transparent',
  },
  {
    icon: '🔒',
    tag: 'TRUST',
    title: 'Anti-Cheat Engine',
    description:
      'Plagiarism detection, tab-switch monitoring, and keystroke analysis keep the arena honest.',
    accent: 'from-neon-purple/20 to-transparent',
  },
]

export function Features() {
  return (
    <section id="features" className="relative py-section">
      <div className="container-app">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={fadeUp}
          custom={0}
          className="mb-14 text-center"
        >
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-neon-cyan mb-3">
            Arsenal
          </p>
          <h2 className="heading-section text-void-50">
            Built for <span className="text-gradient">serious developers</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-void-300 font-body text-lg">
            Every tool you need to train, compete, and dominate — wrapped in a
            battle-hardened platform engineered for speed.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((feature) => (
            <motion.article
              key={feature.title}
              variants={staggerItem}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className={cn(
                'glass-panel neon-border-glow group relative overflow-hidden p-6',
                'transition-shadow duration-300 hover:shadow-[var(--shadow-glow-purple)]',
              )}
            >
              <div
                className={cn(
                  'absolute inset-0 bg-gradient-to-br opacity-60',
                  feature.accent,
                )}
              />
              <div className="relative">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-2xl" role="img" aria-hidden>
                    {feature.icon}
                  </span>
                  <span className="font-mono text-[9px] tracking-[0.3em] text-neon-purple">
                    {feature.tag}
                  </span>
                </div>
                <h3 className="font-display text-lg uppercase tracking-wide text-neon-cyan">
                  {feature.title}
                </h3>
                <p className="mt-3 font-body text-void-300 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
