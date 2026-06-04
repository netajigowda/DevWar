import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ROUTES } from '@/constants'
import { Button } from '@/components/ui/Button'
import { useAuth, useAuthActions } from '@/features/auth/hooks'

export function DashboardNavbar({ onMenuClick, title = 'Overview' }) {
  const reduced = useReducedMotion()
  const { displayName, avatarUrl } = useAuth()
  const { logout } = useAuthActions()

  return (
    <motion.header
      initial={reduced ? false : { y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-4 border-b border-border-subtle bg-void-950/80 px-4 backdrop-blur-xl sm:px-6 lg:h-18"
    >
      <button
        type="button"
        onClick={onMenuClick}
        className="inline-flex size-10 items-center justify-center rounded-lg border border-border-subtle text-void-200 transition-colors hover:border-neon-cyan/30 hover:text-neon-cyan lg:hidden"
        aria-label="Open sidebar"
      >
        <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
        </svg>
      </button>

      <div className="min-w-0 flex-1">
        <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-void-500">Dashboard</p>
        <h1 className="truncate font-display text-base font-semibold uppercase tracking-wider text-void-50 sm:text-lg">
          {title}
        </h1>
      </div>

      <div className="hidden sm:block">
        <label className="sr-only" htmlFor="dashboard-search">
          Search
        </label>
        <div className="relative">
          <svg
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-void-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
          </svg>
          <input
            id="dashboard-search"
            type="search"
            placeholder="Search battles..."
            className="w-48 rounded-lg border border-border-subtle bg-void-900/60 py-2 pl-9 pr-3 font-body text-sm text-void-100 placeholder:text-void-500 focus:border-neon-cyan/40 focus:outline-none lg:w-64"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <Link
          to={ROUTES.HOME}
          className="hidden rounded-lg px-3 py-2 font-body text-xs uppercase tracking-wider text-void-300 transition-colors hover:text-neon-cyan md:inline-flex"
        >
          Home
        </Link>

        <div className="flex items-center gap-2 rounded-lg border border-border-subtle bg-void-900/60 px-2 py-1.5 sm:px-3">
          {avatarUrl ? (
            <img src={avatarUrl} alt="" className="size-7 rounded-md object-cover sm:size-8" />
          ) : (
            <span className="flex size-7 items-center justify-center rounded-md bg-neon-cyan/10 font-mono text-xs font-bold text-neon-cyan sm:size-8">
              {displayName?.charAt(0)?.toUpperCase() ?? '?'}
            </span>
          )}
          <span className="hidden max-w-28 truncate font-mono text-xs text-void-200 sm:inline">
            {displayName}
          </span>
        </div>

        <Button variant="ghost" size="sm" className="hidden sm:inline-flex" onClick={() => logout()}>
          Sign out
        </Button>
      </div>
    </motion.header>
  )
}
