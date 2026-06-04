import { useEffect, useState } from 'react'

/**
 * Animate a number from 0 to `end` when `active` becomes true.
 */
export function useCountUp(end, { duration = 2000, active = false, decimals = 0 } = {}) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!active) return

    let frame
    const start = performance.now()

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - (1 - progress) ** 3
      setValue(end * eased)
      if (progress < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [end, duration, active])

  return decimals > 0 ? value.toFixed(decimals) : Math.round(value).toLocaleString()
}
