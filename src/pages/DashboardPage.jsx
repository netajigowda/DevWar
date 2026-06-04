import { motion } from 'framer-motion'
import { useAuth } from '@/features/auth/hooks'
import {
  DashboardContent,
  DashboardPageHeader,
  DashboardStatsGrid,
  ProfileSummary,
  SkillsRadarChart,
  ActivityHeatmap,
  AchievementsWidget,
  RecentBattles,
  LeaderboardPreview,
  QuickActionsWidget,
} from '@/features/dashboard/components'
import { fadeUp, staggerContainer } from '@/animations/motion'

export function DashboardPage() {
  const { displayName, email, avatarUrl } = useAuth()

  return (
    <DashboardContent>
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="space-y-6"
      >
        {/* Futuristic Dashboard Header */}
        <motion.div variants={fadeUp} custom={0.1}>
          <DashboardPageHeader
            title={
              <>
                ZERO-DAY <span className="text-gradient">COMMAND HUB</span>
              </>
            }
            subtitle={`OPERATOR LOGGED IN: ${displayName} [${email}]`}
          />
        </motion.div>

        {/* Level & XP Profile Summary Panel */}
        <motion.div variants={fadeUp} custom={0.25}>
          <ProfileSummary displayName={displayName} avatarUrl={avatarUrl} />
        </motion.div>

        {/* Circular Win Rate and Trend Mini-Charts */}
        <motion.div variants={fadeUp} custom={0.4}>
          <DashboardStatsGrid />
        </motion.div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Main activity list: Left 2 Columns */}
          <div className="lg:col-span-2 space-y-6">
            {/* Expanded match log complete with editor code blocks */}
            <motion.div variants={fadeUp} custom={0.55}>
              <RecentBattles />
            </motion.div>
            
            {/* Visual grid representing skill radar comparisons and matrix heatmap logs */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <motion.div variants={fadeUp} custom={0.7} className="flex flex-col">
                <SkillsRadarChart />
              </motion.div>
              <motion.div variants={fadeUp} custom={0.8} className="flex flex-col">
                <ActivityHeatmap />
              </motion.div>
            </div>
          </div>

          {/* Right Column Side widgets: Podium leaderboards, achievements and operations buttons */}
          <div className="lg:col-span-1 space-y-6">
            <motion.div variants={fadeUp} custom={0.65}>
              <LeaderboardPreview />
            </motion.div>
            <motion.div variants={fadeUp} custom={0.85}>
              <AchievementsWidget />
            </motion.div>
            <motion.div variants={fadeUp} custom={1.0}>
              <QuickActionsWidget />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </DashboardContent>
  )
}

