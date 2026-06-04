import { dashboardStats } from '@/features/dashboard/data/stats'
import {
  MatchesTrendChart,
  RankTrendChart,
  StreakActivityChart,
  WinRateChart,
} from './charts/StatCharts'
import { DashboardAnimatedStatCard } from './DashboardAnimatedStatCard'

export function DashboardStatsGrid() {
  const { winRate, matchesPlayed, codingStreak, leaderboardRank } = dashboardStats

  const cards = [
    {
      ...winRate,
      decimals: 0,
      chart: (animate) => <WinRateChart value={winRate.value} color={winRate.color} animate={animate} />,
    },
    {
      ...matchesPlayed,
      chart: (animate) => (
        <MatchesTrendChart data={matchesPlayed.trend} color={matchesPlayed.color} animate={animate} />
      ),
    },
    {
      ...codingStreak,
      chart: (animate) => (
        <StreakActivityChart
          data={codingStreak.activity}
          color={codingStreak.color}
          animate={animate}
        />
      ),
    },
    {
      ...leaderboardRank,
      chart: (animate) => (
        <RankTrendChart data={leaderboardRank.history} color={leaderboardRank.color} animate={animate} />
      ),
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((stat, i) => (
        <DashboardAnimatedStatCard key={stat.label} {...stat} index={i} />
      ))}
    </div>
  )
}
