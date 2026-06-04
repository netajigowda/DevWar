import { cn } from '@/utils'

export function Card({ children, className, glow = false, ...props }) {
  return (
    <div
      className={cn(
        'glass-panel neon-border p-6',
        glow && 'hover:shadow-[var(--shadow-glow-cyan)] transition-shadow duration-300',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}
