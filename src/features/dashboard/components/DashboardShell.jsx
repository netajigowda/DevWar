import { DashboardBackground } from './DashboardBackground'
import { DashboardContent } from './DashboardContent'

export function DashboardShell({ children }) {
  return (
    <div className="relative min-h-full overflow-hidden">
      <DashboardBackground />
      <DashboardContent className="relative z-10 py-2 md:py-4">{children}</DashboardContent>
    </div>
  )
}
