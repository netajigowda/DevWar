import { forwardRef } from 'react'
import { cn } from '@/utils'

export const Input = forwardRef(function Input(
  { label, error, hint, className, id, ...props },
  ref,
) {
  const inputId = id ?? props.name

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="mb-2 block font-mono text-[10px] uppercase tracking-[0.2em] text-void-300"
        >
          {label}
        </label>
      )}
      <input
        ref={ref}
        id={inputId}
        className={cn(
          'w-full rounded-lg border bg-void-950/60 px-4 py-3',
          'font-body text-void-50 placeholder:text-void-500',
          'border-border-subtle backdrop-blur-sm',
          'transition-colors duration-200',
          'focus:border-neon-cyan/50 focus:outline-none focus:ring-2 focus:ring-neon-cyan/20',
          error && 'border-neon-pink/60 focus:border-neon-pink/60 focus:ring-neon-pink/20',
          className,
        )}
        {...props}
      />
      {error && (
        <p className="mt-1.5 font-mono text-xs text-neon-pink" role="alert">
          {error}
        </p>
      )}
      {hint && !error && (
        <p className="mt-1.5 font-mono text-[10px] text-void-500">{hint}</p>
      )}
    </div>
  )
})
