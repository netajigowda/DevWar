import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ROUTES } from '@/constants'
import { Button } from '@/components/ui/Button'
import { ThemeCustomizer } from '@/components/ui/ThemeCustomizer'
import { useAppStore } from '@/store/useAppStore'
import { useAuth } from '@/features/auth/hooks'
import { useAuthActions } from '@/features/auth/hooks'
import { cn } from '@/utils'

const navLinks = [
  { href: '#features', label: 'Features' },
  { href: '#leaderboard', label: 'Leaderboard' },
  { href: '#cta', label: 'Pricing' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const reduced = useReducedMotion()
  const navigate = useNavigate()
  const { state } = useAppStore()
  const { isAuthenticated, displayName, avatarUrl, isInitialized } = useAuth()
  const { logout } = useAuthActions()

  const handleLogout = async () => {
    setOpen(false)
    await logout()
  }

  return (
    <motion.header
      initial={reduced ? false : { y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'sticky top-0 z-40 border-b border-border-subtle',
        'bg-void-950/70 backdrop-blur-xl',
      )}
    >
      <div className="container-app flex h-16 items-center justify-between md:h-[4.5rem]">
        <Link to={ROUTES.HOME} className="flex items-center gap-3 group">
          <span className="relative flex size-2.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-neon-cyan opacity-40" />
            <span className="relative inline-flex size-2.5 rounded-full bg-neon-cyan shadow-[var(--shadow-glow-cyan)]" />
          </span>
          <span className="font-display text-lg font-bold tracking-[0.2em] text-gradient">
            DEVBATTLE
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8" aria-label="Main">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-body text-sm uppercase tracking-wider text-void-200 hover:text-neon-cyan transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 rounded-lg border border-border-subtle bg-void-900/60 px-3 py-1.5 text-[10px] uppercase tracking-[0.24em] text-void-200">
            <span className={`size-2 rounded-full ${state.presence === 'online' ? 'bg-neon-cyan shadow-[var(--shadow-glow-cyan)]' : 'bg-void-600'} `} />
            <span>{state.presence === 'online' ? 'Online' : 'Away'}</span>
          </div>
          <ThemeCustomizer />
          {isInitialized && isAuthenticated ? (
            <>
              <Link
                to={ROUTES.DASHBOARD}
                className="hidden sm:flex items-center gap-2 rounded-lg border border-border-subtle bg-void-900/60 px-3 py-1.5 hover:border-neon-cyan/30 transition-colors"
              >
                {avatarUrl ? (
                  <img src={avatarUrl} alt="" className="size-6 rounded-md object-cover" />
                ) : (
                  <span className="flex size-6 items-center justify-center rounded-md bg-neon-cyan/10 font-mono text-[10px] font-bold text-neon-cyan">
                    {displayName?.charAt(0)?.toUpperCase()}
                  </span>
                )}
                <span className="font-mono text-xs text-void-200 max-w-[100px] truncate">
                  {displayName}
                </span>
              </Link>
                <Link
                  to={ROUTES.LEADERBOARD}
                  className="hidden sm:flex items-center gap-2 rounded-lg border border-border-subtle bg-void-900/60 px-3 py-1.5 hover:border-neon-cyan/30 transition-colors"
                >
                  <span className="font-mono text-xs text-void-200">📊 Leaderboard</span>
                </Link>
              <Button
                variant="ghost"
                size="sm"
                className="hidden sm:inline-flex"
                onClick={handleLogout}
              >
                Sign out
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="ghost"
                size="sm"
                className="hidden sm:inline-flex"
                onClick={() => navigate(ROUTES.LOGIN)}
              >
                Log in
              </Button>
              <Button
                size="sm"
                className="glow-btn-cyan hidden sm:inline-flex"
                onClick={() => navigate(ROUTES.SIGNUP)}
              >
                Start Free
              </Button>
            </>
          )}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Toggle menu"
          >
            {open ? 'Close' : 'Menu'}
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden border-t border-border-subtle bg-void-950/95 backdrop-blur-xl"
            aria-label="Mobile"
          >
            <div className="container-app flex flex-col gap-1 py-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2.5 font-body text-sm uppercase tracking-wider text-void-200 hover:bg-neon-cyan/10 hover:text-neon-cyan"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-3 flex flex-col gap-2 border-t border-border-subtle pt-4">
                {isAuthenticated ? (
                  <>
                    <Link
                      to={ROUTES.DASHBOARD}
                      onClick={() => setOpen(false)}
                      className="rounded-lg px-3 py-2.5 font-body text-sm text-neon-cyan"
                    >
                      Dashboard
                    </Link>
                      <Link
                        to={ROUTES.LEADERBOARD}
                        onClick={() => setOpen(false)}
                        className="rounded-lg px-3 py-2.5 font-body text-sm text-neon-cyan"
                      >
                        Leaderboard
                      </Link>
                    <Button variant="ghost" size="md" onClick={handleLogout}>
                      Sign out
                    </Button>
                  </>
                ) : (
                  <>
                    <Button
                      variant="ghost"
                      size="md"
                      onClick={() => {
                        setOpen(false)
                        navigate(ROUTES.LOGIN)
                      }}
                    >
                      Log in
                    </Button>
                    <Button
                      size="md"
                      className="glow-btn-cyan"
                      onClick={() => {
                        setOpen(false)
                        navigate(ROUTES.SIGNUP)
                      }}
                    >
                      Start Free
                    </Button>
                  </>
                )}
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
