import { NavLink } from 'react-router-dom'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { cn } from '@/utils'
import { ROUTES } from '@/constants'
import { fadeOverlay, slideInLeft } from '@/animations/motion'

const navItems = [
  {
    to: ROUTES.DASHBOARD,
    label: 'Overview',
    icon: (
      <svg className="size-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />
      </svg>
    ),
    end: true,
  },
  {
    to: `${ROUTES.DASHBOARD}/battles`,
    label: 'Battles',
    icon: (
      <svg className="size-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0 1 12 21.75a8.25 8.25 0 0 1-6.715-3.477c.339-1.393.664-2.762.988-4.093.173-.748.35-1.497.527-2.246a8.25 8.25 0 0 1 8.512-6.72ZM12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Z" />
      </svg>
    ),
    disabled: true,
  },
  {
    to: `${ROUTES.DASHBOARD}/leaderboard`,
    label: 'Leaderboard',
    icon: (
      <svg className="size-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 0 1 3 3h-15a3 3 0 0 1 3-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 0 1-.982-3.172M9.497 14.25a7.454 7.454 0 0 0 .981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 0 0 7.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 0 0 2.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 0 1 2.916.52 6.003 6.003 0 0 1-5.395 4.972m0 0a6.726 6.726 0 0 1-2.749 1.35m0 0a6.772 6.772 0 0 1-3.044 0" />
      </svg>
    ),
    disabled: true,
  },
  {
    to: `${ROUTES.DASHBOARD}/settings`,
    label: 'Settings',
    icon: (
      <svg className="size-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
      </svg>
    ),
    disabled: true,
  },
]

function SidebarNav({ onClose }) {
  return (
    <nav className="flex-1 space-y-1 overflow-y-auto p-4">
      {navItems.map((item) =>
        item.disabled ? (
          <span
            key={item.label}
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 font-body text-sm text-void-500 opacity-50 cursor-not-allowed"
            title="Coming soon"
          >
            {item.icon}
            {item.label}
          </span>
        ) : (
          <NavLink
            key={item.label}
            to={item.to}
            end={item.end}
            onClick={onClose}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 font-body text-sm transition-colors',
                isActive
                  ? 'bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/20'
                  : 'text-void-200 hover:bg-void-800/60 hover:text-neon-cyan',
              )
            }
          >
            {item.icon}
            {item.label}
          </NavLink>
        ),
      )}
    </nav>
  )
}

function SidebarBrand() {
  return (
    <div className="flex h-16 items-center gap-3 border-b border-border-subtle px-5 lg:h-18">
      <span className="relative flex size-2.5">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-neon-cyan opacity-40" />
        <span className="relative inline-flex size-2.5 rounded-full bg-neon-cyan shadow-(--shadow-glow-cyan)" />
      </span>
      <span className="font-display text-sm font-bold tracking-[0.2em] text-gradient">DEVBATTLE</span>
    </div>
  )
}

export function DashboardSidebar({ open, onClose }) {
  const reduced = useReducedMotion()

  return (
    <>
      {/* Desktop sidebar — always visible */}
      <aside
        className="hidden lg:flex w-64 shrink-0 flex-col border-r border-border-subtle bg-void-950/95 backdrop-blur-xl"
        aria-label="Dashboard navigation"
      >
        <SidebarBrand />
        <SidebarNav onClose={onClose} />
        <div className="border-t border-border-subtle p-4">
          <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-void-500">Season 1 · Beta</p>
        </div>
      </aside>

      {/* Mobile sidebar — animated drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              key="sidebar-backdrop"
              variants={fadeOverlay}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed inset-0 z-40 bg-black/60 lg:hidden"
              aria-label="Close sidebar"
              onClick={onClose}
            />
            <motion.aside
              key="sidebar-drawer"
              variants={reduced ? undefined : slideInLeft}
              initial={reduced ? false : 'hidden'}
              animate="visible"
              exit="exit"
              className="fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-border-subtle bg-void-950/95 backdrop-blur-xl lg:hidden"
              aria-label="Dashboard navigation"
            >
              <SidebarBrand />
              <SidebarNav onClose={onClose} />
              <div className="border-t border-border-subtle p-4">
                <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-void-500">
                  Season 1 · Beta
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
