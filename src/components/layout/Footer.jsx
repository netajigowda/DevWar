import { motion } from 'framer-motion'
import { fadeUp } from '@/animations/motion'

const columns = [
  {
    title: 'Product',
    links: ['Battles', 'Leaderboard', 'Tournaments', 'Challenges', 'API'],
  },
  {
    title: 'Company',
    links: ['About', 'Careers', 'Blog', 'Press', 'Contact'],
  },
  {
    title: 'Resources',
    links: ['Docs', 'Community', 'Discord', 'Status', 'Support'],
  },
  {
    title: 'Legal',
    links: ['Privacy', 'Terms', 'Cookies', 'Security'],
  },
]

export function Footer() {
  return (
    <footer className="relative border-t border-border-subtle mt-auto">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon-cyan/40 to-transparent" />

      <div className="container-app py-14">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          custom={0}
          className="grid gap-10 sm:grid-cols-2 lg:grid-cols-6"
        >
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="size-2 rounded-full bg-neon-cyan shadow-[var(--shadow-glow-cyan)]" />
              <span className="font-display text-lg font-bold tracking-[0.15em] text-gradient">
                DEVBATTLE
              </span>
            </div>
            <p className="max-w-xs font-body text-void-400 leading-relaxed">
              The competitive coding platform where developers battle, rank, and
              become legends.
            </p>
            <p className="mt-6 font-mono text-[10px] text-void-500">
              SYS.STATUS:{' '}
              <span className="text-neon-green">ONLINE</span>
              {' · '}
              v2.4.0
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="font-display text-xs uppercase tracking-[0.2em] text-void-200 mb-4">
                {col.title}
              </h3>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="font-body text-sm text-void-400 hover:text-neon-cyan transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border-subtle pt-8 sm:flex-row">
          <p className="font-mono text-xs text-void-500">
            &copy; {new Date().getFullYear()} DevBattle. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['GitHub', 'Twitter', 'Discord'].map((social) => (
              <a
                key={social}
                href="#"
                className="font-mono text-xs uppercase tracking-wider text-void-500 hover:text-neon-cyan transition-colors"
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
