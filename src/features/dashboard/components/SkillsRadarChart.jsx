import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'
import { skillsData } from '../data/battlesData'
import { DashboardCard } from './DashboardCard'

export function SkillsRadarChart() {
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-panel border-void-700 bg-void-950/90 px-3 py-2 font-mono text-[10px]">
          <p className="font-bold text-void-100 uppercase tracking-widest">{payload[0].payload.subject}</p>
          <div className="mt-1 space-y-0.5">
            <p className="text-neon-cyan">
              Your Level: <span className="font-bold">{payload[0].value}%</span>
            </p>
            <p className="text-neon-purple">
              Global Average: <span className="font-bold">{payload[1].value}%</span>
            </p>
          </div>
        </div>
      )
    }
    return null
  }

  return (
    <DashboardCard title="Coding Attributes" subtitle="Skills balance" className="flex flex-col justify-between">
      <div className="relative flex items-center justify-center min-h-[220px]">
        {/* Glow backdrop behind chart */}
        <div className="absolute size-36 bg-radial from-neon-purple/5 to-transparent blur-xl pointer-events-none" />

        <ResponsiveContainer width="100%" height={220}>
          <RadarChart cx="50%" cy="50%" outerRadius="75%" data={skillsData}>
            <PolarGrid stroke="#1e2238" strokeWidth={1} />
            <PolarAngleAxis
              dataKey="subject"
              stroke="#6e7290"
              tick={{ fill: '#c4c6d4', fontSize: 10, fontFamily: 'Rajdhani', fontWeight: 600 }}
            />
            <PolarRadiusAxis
              angle={30}
              domain={[0, 100]}
              tick={{ fill: '#4a4f6e', fontSize: 9 }}
              stroke="#1e2238"
            />
            <Tooltip content={<CustomTooltip />} />
            
            {/* Global average radar shape */}
            <Radar
              name="Global Average"
              dataKey="B"
              stroke="#a855f7"
              fill="#a855f7"
              fillOpacity={0.12}
              strokeWidth={1}
            />

            {/* User rating radar shape */}
            <Radar
              name="Your Level"
              dataKey="A"
              stroke="#00f0ff"
              fill="#00f0ff"
              fillOpacity={0.25}
              strokeWidth={2}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {/* Chart Legend */}
      <div className="mt-4 flex items-center justify-center gap-6 border-t border-border-subtle/55 pt-3 font-mono text-[9px]">
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-4 rounded-sm bg-neon-cyan shadow-[var(--shadow-glow-cyan)]" />
          <span className="text-void-100 uppercase tracking-widest">You (Level V)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-4 rounded-sm bg-neon-purple shadow-[var(--shadow-glow-purple)]" />
          <span className="text-void-300 uppercase tracking-widest">Global Rank Avg</span>
        </div>
      </div>
    </DashboardCard>
  )
}
