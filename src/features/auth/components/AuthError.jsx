import { motion, AnimatePresence } from 'framer-motion'

export function AuthError({ message }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: -8, height: 0 }}
          animate={{ opacity: 1, y: 0, height: 'auto' }}
          exit={{ opacity: 0, y: -8, height: 0 }}
          role="alert"
          className="overflow-hidden rounded-lg border border-neon-pink/40 bg-neon-pink/10 px-4 py-3"
        >
          <p className="font-mono text-sm text-neon-pink">{message}</p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
