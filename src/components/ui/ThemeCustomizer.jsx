import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAppStore } from '@/store/useAppStore'
import { Button } from '@/components/ui/Button'

const THEME_OPTIONS = [
  { id: 'dark', label: 'Neon Core', accent: 'cyan' },
  { id: 'synth', label: 'Synthwave', accent: 'pink' },
  { id: 'forest', label: 'Aurora', accent: 'green' },
]

export function ThemeCustomizer() {
  const { theme, setTheme, premiumVisuals, togglePremiumVisuals } = useAppStore()
  const [open, setOpen] = useState(false)

  const handleThemeSelect = (themeId) => {
    setTheme(themeId)
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="hidden sm:inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-void-900/60 px-3 py-1.5 text-xs uppercase tracking-[0.24em] text-void-200 hover:border-neon-cyan/30 transition-colors"
      >
        Theme
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 top-full mt-3 w-64 rounded-2xl border border-void-700 bg-void-950/95 p-4 shadow-[0_0_40px_rgba(0,0,0,0.45)] backdrop-blur-2xl"
          >
            <div className="mb-3 flex items-center justify-between text-xs uppercase tracking-[0.24em] text-void-400">
              <span>Visual Studio</span>
              <span className="rounded-full border border-void-700 px-2 py-0.5 text-void-500">{theme}</span>
            </div>

            <div className="grid grid-cols-3 gap-2 mb-4">
              {THEME_OPTIONS.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => handleThemeSelect(option.id)}
                  className={`rounded-2xl border px-3 py-2 text-[10px] uppercase tracking-[0.24em] transition-all duration-200 ${
                    theme === option.id
                      ? 'border-neon-cyan bg-neon-cyan/10 text-neon-cyan shadow-[0_0_16px_rgba(0,240,255,0.18)]'
                      : 'border-void-800 bg-void-900 text-void-300 hover:border-neon-cyan/25 hover:bg-void-900/80'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>

            <div className="rounded-2xl border border-void-800 bg-void-900/70 p-3">
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-void-400 mb-3">
                <span>Premium Motion</span>
                <span className="font-bold text-void-100">{premiumVisuals ? 'On' : 'Off'}</span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={togglePremiumVisuals}
                className="w-full text-[10px] uppercase tracking-[0.24em]"
              >
                {premiumVisuals ? 'Disable motion' : 'Enable motion'}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
