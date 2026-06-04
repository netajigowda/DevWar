export function AuthCard({ children }) {
  return (
    <div className="glass-panel-strong neon-border-glow relative overflow-hidden p-6 sm:p-8">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon-cyan/50 to-transparent" />
      {children}
    </div>
  )
}
