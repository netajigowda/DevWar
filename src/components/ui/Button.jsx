import { cn } from '@/utils'

const variants = {
  primary:
    'bg-neon-cyan/10 text-neon-cyan border-neon-cyan/40 hover:bg-neon-cyan/20 hover:shadow-[var(--shadow-glow-cyan)]',
  secondary:
    'bg-neon-purple/10 text-neon-purple border-neon-purple/40 hover:bg-neon-purple/20 hover:shadow-[var(--shadow-glow-purple)]',
  ghost: 'bg-transparent text-void-200 border-void-600 hover:border-void-400 hover:text-void-50',
}

const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-5 py-2.5 text-base',
  lg: 'px-7 py-3 text-lg',
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  className,
  ...props
}) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex items-center justify-center gap-2',
        'font-display font-semibold uppercase tracking-widest',
        'rounded-lg border transition-all duration-200',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-cyan',
        'disabled:opacity-50 disabled:pointer-events-none',
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
