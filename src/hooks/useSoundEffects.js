import { useRef } from 'react'

const SOUND_MAP = {
  match: { frequency: 450, duration: 0.12, type: 'triangle' },
  success: { frequency: 880, duration: 0.18, type: 'sine' },
  warning: { frequency: 220, duration: 0.16, type: 'square' },
  notification: { frequency: 660, duration: 0.14, type: 'sine' },
  replay: { frequency: 520, duration: 0.1, type: 'triangle' },
}

function createAudioContext() {
  if (typeof window === 'undefined') return null
  const AudioContext = window.AudioContext || window.webkitAudioContext
  if (!AudioContext) return null
  return new AudioContext()
}

export function useSoundEffects() {
  const audioRef = useRef(null)

  if (!audioRef.current && typeof window !== 'undefined') {
    audioRef.current = createAudioContext()
  }

  const playSound = (key) => {
    const context = audioRef.current
    if (!context || !SOUND_MAP[key]) return

    if (context.state === 'suspended') {
      context.resume().catch(() => {})
    }

    const { frequency, duration, type } = SOUND_MAP[key]
    const oscillator = context.createOscillator()
    const gain = context.createGain()

    oscillator.type = type
    oscillator.frequency.value = frequency
    gain.gain.setValueAtTime(0.001, context.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.18, context.currentTime + 0.01)
    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + duration)

    oscillator.connect(gain)
    gain.connect(context.destination)
    oscillator.start(context.currentTime)
    oscillator.stop(context.currentTime + duration)
  }

  return { playSound }
}
