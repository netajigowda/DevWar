import { AnimatePresence, motion } from 'framer-motion'
import { useAppStore } from '@/store/useAppStore'

const VARIANT_STYLE = {
  info: 'bg-void-900 border-neon-cyan text-void-100',
  success: 'bg-void-900 border-neon-green text-neon-green',
  warning: 'bg-void-900 border-neon-pink text-neon-pink',
}

export function Toaster() {
  const { notifications, dismissNotification } = useAppStore()

  return (
    <div className="fixed bottom-5 right-5 z-[90] flex flex-col gap-3">
      <AnimatePresence initial={false}>
        {notifications.map((notification) => (
          <motion.div
            key={notification.id}
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.9 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className={`glass-panel border px-4 py-3 max-w-sm ${VARIANT_STYLE[notification.variant] || VARIANT_STYLE.info}`}
            onClick={() => dismissNotification(notification.id)}
          >
            <p className="font-display text-xs uppercase tracking-[0.22em] text-current">
              {notification.message}
            </p>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
