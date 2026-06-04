import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  YAxis,
} from 'recharts'
import { CHART_COLORS } from '@/features/dashboard/data/stats'

const CHART_ANIMATION = {
  isAnimationActive: true,
  animationDuration: 1400,
  animationEasing: 'ease-out',
}

export function WinRateChart({ value, color = CHART_COLORS.green, animate = true }) {
  const data = [
    { name: 'Wins', value },
    { name: 'Losses', value: 100 - value },
  ]

  return (
    <ResponsiveContainer width="100%" height={72}>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          innerRadius={26}
          outerRadius={36}
          startAngle={90}
          endAngle={-270}
          stroke="none"
          {...(animate ? CHART_ANIMATION : { isAnimationActive: false })}
        >
          <Cell fill={color} />
          <Cell fill={CHART_COLORS.void700} />
        </Pie>
      </PieChart>
    </ResponsiveContainer>
  )
}

export function MatchesTrendChart({ data, color = CHART_COLORS.cyan, animate = true }) {
  return (
    <ResponsiveContainer width="100%" height={72}>
      <AreaChart data={data} margin={{ top: 8, right: 4, left: 4, bottom: 0 }}>
        <defs>
          <linearGradient id="matchesGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.35} />
            <stop offset="100%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <Area
          type="monotone"
          dataKey="matches"
          stroke={color}
          fill="url(#matchesGradient)"
          strokeWidth={2}
          {...(animate ? CHART_ANIMATION : { isAnimationActive: false })}
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}

export function StreakActivityChart({ data, color = CHART_COLORS.pink, animate = true }) {
  return (
    <ResponsiveContainer width="100%" height={72}>
      <BarChart data={data} margin={{ top: 8, right: 0, left: 0, bottom: 0 }}>
        <Bar
          dataKey="active"
          radius={[3, 3, 0, 0]}
          maxBarSize={12}
          {...(animate ? CHART_ANIMATION : { isAnimationActive: false })}
        >
          {data.map((entry) => (
            <Cell key={entry.day} fill={entry.active ? color : CHART_COLORS.void600} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}

export function RankTrendChart({ data, color = CHART_COLORS.purple, animate = true }) {
  return (
    <ResponsiveContainer width="100%" height={72}>
      <LineChart data={data} margin={{ top: 8, right: 4, left: 4, bottom: 0 }}>
        <YAxis domain={['dataMin - 8', 'dataMax + 8']} reversed hide />
        <Line
          type="monotone"
          dataKey="rank"
          stroke={color}
          strokeWidth={2}
          dot={false}
          activeDot={false}
          {...(animate ? CHART_ANIMATION : { isAnimationActive: false })}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
