import { useNavigate } from 'react-router-dom'
import { DashboardCard } from './DashboardCard'

export function QuickActionsWidget() {
  const navigate = useNavigate()

  const handleActionClick = (label) => {
    if (label.toLowerCase() === 'start a battle') {
      navigate('/battle/cyber-arena-303')
    }
  }
  const actions = [
    {
      label: 'Start a battle',
      description: 'Find a live ELO match in the queue',
      color: 'border-neon-cyan/30 bg-neon-cyan/5 text-neon-cyan hover:bg-neon-cyan/15 hover:border-neon-cyan/50 hover:shadow-[0_0_15px_rgba(0,240,255,0.15)]',
      icon: (
        <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0 1 12 21.75a8.25 8.25 0 0 1-6.715-3.477c.339-1.393.664-2.762.988-4.093.173-.748.35-1.497.527-2.246a8.25 8.25 0 0 1 8.512-6.72ZM12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Z" />
        </svg>
      )
    },
    {
      label: 'Practice Arena',
      description: 'Solve challenges at your own pace',
      color: 'border-neon-green/30 bg-neon-green/5 text-neon-green hover:bg-neon-green/15 hover:border-neon-green/50 hover:shadow-[0_0_15px_rgba(52,211,153,0.15)]',
      icon: (
        <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0 1 15 18.257V17.25m6-12V15a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 15V5.25m18 0A2.25 2.25 0 0 0 18.75 3H5.25A2.25 2.25 0 0 0 3 5.25m18 0V12a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 12V5.25" />
        </svg>
      )
    },
    {
      label: 'View Hall of Fame',
      description: 'Examine complete competitive rosters',
      color: 'border-neon-purple/30 bg-neon-purple/5 text-neon-purple hover:bg-neon-purple/15 hover:border-neon-purple/50 hover:shadow-[0_0_15px_rgba(168,85,247,0.15)]',
      icon: (
        <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 0 1 3 3h-15a3 3 0 0 1 3-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 0 1-.982-3.172M9.497 14.25a7.454 7.454 0 0 0 .981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 0 0 7.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 0 0 2.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 0 1 2.916.52 6.003 6.003 0 0 1-5.395 4.972m0 0a6.726 6.726 0 0 1-2.749 1.35m0 0a6.772 6.772 0 0 1-3.044 0" />
        </svg>
      )
    }
  ]

  return (
    <DashboardCard title="Operations" subtitle="Quick actions">
      <div className="space-y-3">
        {actions.map((act) => (
          <button
            key={act.label}
            type="button"
            onClick={() => handleActionClick(act.label)}
            className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left font-display transition-all duration-300 ${act.color}`}
          >
            <div>
              <h5 className="text-xs font-bold uppercase tracking-wider">{act.label}</h5>
              <p className="mt-0.5 font-body text-[10px] text-void-300 leading-none">
                {act.description}
              </p>
            </div>
            <div className="flex items-center gap-1 shrink-0 ml-4">
              {act.icon}
              <span className="font-mono text-xs select-none">→</span>
            </div>
          </button>
        ))}
      </div>
    </DashboardCard>
  )
}
