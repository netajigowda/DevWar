import { motion } from 'framer-motion'
import { staggerItem } from '../../../animations/motion'

/**
 * ModeSelector Component
 * 
 * Allows user to select matchmaking mode
 * - Skill-Based: Match players with similar ELO
 * - Random: Random player matching
 */
export function ModeSelector({ selectedMode, onModeChange, disabled = false }) {
  const modes = [
    {
      id: 'skill-based',
      name: 'Skill-Based',
      description: 'Match with players of similar skill level',
      icon: '⚔️',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      id: 'random',
      name: 'Random',
      description: 'Random opponent selection',
      icon: '🎲',
      color: 'from-purple-500 to-pink-500',
    },
  ]

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-white">Matchmaking Mode</h3>
      
      <motion.div
        className="grid grid-cols-2 gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {modes.map((mode) => (
          <motion.button
            key={mode.id}
            className={`relative overflow-hidden rounded-lg border-2 p-4 transition-all duration-300 ${
              selectedMode === mode.id
                ? `border-${mode.id === 'skill-based' ? 'blue' : 'purple'}-500 bg-slate-700/50`
                : 'border-slate-600 bg-slate-800/30 hover:border-slate-500'
            } ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}
            onClick={() => !disabled && onModeChange(mode.id)}
            variants={staggerItem}
            disabled={disabled}
            whileHover={{ scale: disabled ? 1 : 1.02 }}
            whileTap={{ scale: disabled ? 1 : 0.98 }}
          >
            {/* Gradient Background */}
            {selectedMode === mode.id && (
              <motion.div
                className={`absolute inset-0 bg-gradient-to-r ${mode.color} opacity-10`}
                layoutId="modeGradient"
              />
            )}

            {/* Content */}
            <div className="relative">
              <div className="mb-2 text-3xl">{mode.icon}</div>
              <h4 className="font-semibold text-white">{mode.name}</h4>
              <p className="text-xs text-slate-400">{mode.description}</p>
            </div>

            {/* Selection Indicator */}
            {selectedMode === mode.id && (
              <motion.div
                className="absolute top-2 right-2 h-3 w-3 rounded-full bg-green-400"
                layoutId="modeIndicator"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            )}
          </motion.button>
        ))}
      </motion.div>
    </div>
  )
}
