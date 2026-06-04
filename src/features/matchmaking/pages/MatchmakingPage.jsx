import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useMatchmaking } from '../hooks'
import {
  QueueStats,
  MatchmakingAnimation,
  OpponentCard,
  ModeSelector,
  QueueCard,
} from '../components'
import { Button } from '../../../components/ui/Button'
import { Card } from '../../../components/ui/Card'
import { staggerContainer, staggerItem, fadeUp } from '../../../animations/motion'

/**
 * MatchmakingPage
 * 
 * Main matchmaking page for competitive mode
 * Features:
 * - Matchmaking mode selection
 * - Real-time queue statistics
 * - Queue status and timer
 * - Match found notification
 * - Opponent preview
 */
export function MatchmakingPage() {
  const navigate = useNavigate()
  const {
    isQueued,
    matchFound,
    queueStatus,
    onlinePlayerCount,
    queueStats,
    error,
    loading,
    waitTime,
    matchmakingMode,
    matchQualityScore,
    joinQueue,
    leaveQueue,
    acknowledgeMatch,
    resetMatch,
  } = useMatchmaking()

  const [selectedMode, setSelectedMode] = useState('skill-based')
  const [userElo, setUserElo] = useState(1000) // Should come from user profile
  const [showModeSelector, setShowModeSelector] = useState(true)

  // Handle match found - auto proceed to battle
  useEffect(() => {
    if (matchFound?.roomId) {
      const timer = setTimeout(() => {
        acknowledgeMatch(matchFound.roomId)
        navigate(`/battle/${matchFound.roomId}`)
      }, 3000) // Show match for 3 seconds before proceeding

      return () => clearTimeout(timer)
    }
  }, [matchFound, acknowledgeMatch, navigate])

  const handleJoinQueue = () => {
    setShowModeSelector(false)
    joinQueue({
      username: 'Player', // Should come from user profile
      avatar: null, // Should come from user profile
      elo: userElo,
      matchmakingMode: selectedMode,
      eloRange: 150,
    })
  }

  const handleLeaveQueue = () => {
    leaveQueue()
    setShowModeSelector(true)
    resetMatch()
  }

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <motion.div className="mb-12 text-center" variants={staggerContainer} initial="hidden" animate="visible">
          <motion.h1
            className="mb-2 text-5xl font-bold bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent"
            variants={staggerItem}
          >
            Competitive Matchmaking
          </motion.h1>
          <motion.p className="text-lg text-slate-400" variants={staggerItem}>
            Find your perfect opponent and battle in real-time
          </motion.p>
        </motion.div>

        {/* Error Display */}
        {error && (
          <motion.div
            className="mb-6 rounded-lg border-l-4 border-red-500 bg-red-900/20 p-4 text-red-400"
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
          >
            {error}
          </motion.div>
        )}

        {/* Main Content */}
        <motion.div
          className="grid gap-8 lg:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {/* Left Column - Mode Selection & Stats */}
          <motion.div className="space-y-6 lg:col-span-1" variants={staggerItem}>
            {/* Mode Selector */}
            {showModeSelector && !isQueued && (
              <Card className="border-slate-700 bg-gradient-to-br from-slate-800 to-slate-900">
                <ModeSelector
                  selectedMode={selectedMode}
                  onModeChange={setSelectedMode}
                  disabled={isQueued || loading}
                />

                <motion.div className="mt-6" variants={staggerItem}>
                  <Button
                    onClick={handleJoinQueue}
                    disabled={loading || isQueued}
                    className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:from-blue-600 hover:to-cyan-600"
                  >
                    {loading ? 'Joining...' : 'Find Match'}
                  </Button>
                </motion.div>
              </Card>
            )}

            {/* Queue Statistics */}
            <motion.div variants={staggerItem}>
              <h3 className="mb-4 text-lg font-semibold text-white">Queue Info</h3>
              <QueueStats stats={queueStats} onlineCount={onlinePlayerCount} />
            </motion.div>
          </motion.div>

          {/* Right Column - Queue/Match Status */}
          <motion.div className="space-y-6 lg:col-span-2" variants={staggerItem}>
            {/* Queued State */}
            {isQueued && !matchFound && (
              <motion.div
                className="space-y-6"
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
              >
                <Card className="border-slate-700 bg-gradient-to-br from-slate-800 to-slate-900 p-0">
                  <MatchmakingAnimation isSearching={true} waitTime={waitTime} />
                </Card>

                <QueueCard waitTime={waitTime} onLeaveQueue={handleLeaveQueue} isLoading={loading} />
              </motion.div>
            )}

            {/* Match Found State */}
            {matchFound && (
              <motion.div
                className="space-y-6"
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
              >
                <Card className="border-slate-700 bg-gradient-to-br from-slate-800 to-slate-900 p-0">
                  <MatchmakingAnimation isSearching={false} waitTime={waitTime} />
                </Card>

                <OpponentCard opponent={matchFound.opponent} quality={Math.round(matchQualityScore)} />

                <motion.div
                  className="text-center"
                  animate={{ opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <p className="text-sm text-slate-400">Redirecting to battle...</p>
                </motion.div>
              </motion.div>
            )}

            {/* Idle State */}
            {!isQueued && !matchFound && showModeSelector && (
              <Card className="border-slate-700 bg-gradient-to-br from-slate-800 to-slate-900 p-8">
                <motion.div
                  className="text-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <div className="mb-4 text-5xl">⚔️</div>
                  <h3 className="mb-2 text-2xl font-bold text-white">Ready to Battle?</h3>
                  <p className="text-slate-400">
                    Select a matchmaking mode and find your opponent to start competing!
                  </p>
                </motion.div>
              </Card>
            )}
          </motion.div>
        </motion.div>

        {/* Footer Info */}
        <motion.div
          className="mt-12 grid gap-4 md:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {[
            { icon: '🎯', title: 'Fair Matching', desc: 'Play against opponents of your skill level' },
            { icon: '⚡', title: 'Quick Games', desc: 'Fast matchmaking and dynamic gameplay' },
            { icon: '📊', title: 'Track Progress', desc: 'Improve your ELO and climb the ranks' },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              className="rounded-lg border border-slate-700 bg-slate-800/30 p-4 text-center"
              variants={staggerItem}
            >
              <div className="mb-2 text-3xl">{item.icon}</div>
              <h4 className="font-semibold text-white">{item.title}</h4>
              <p className="text-xs text-slate-400">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  )
}
