import { motion } from 'framer-motion'
import { LeaderboardRow } from './LeaderboardRow'
import { staggerContainer } from '../../../animations/motion'
import { Button } from '../../../components/ui/Button'

/**
 * LeaderboardTable Component
 * 
 * Displays full leaderboard with pagination
 */
export function LeaderboardTable({ players, currentPage = 1, pageSize = 50, totalPlayers, onPageChange, currentUserId }) {
  if (!players || players.length === 0) {
    return (
      <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-8 text-center">
        <p className="text-slate-400">No players found</p>
      </div>
    )
  }

  const totalPages = Math.ceil(totalPlayers / pageSize)
  const startRank = (currentPage - 1) * pageSize + 1

  return (
    <motion.div
      className="space-y-4"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
    >
      {/* Table */}
      <div className="overflow-x-auto rounded-lg border border-slate-700 bg-slate-800/50">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-700 bg-slate-900/50">
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-300">Rank</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-300">Player</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-300">Tier</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-300">Rating</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-slate-300">Win Rate</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-slate-300">Record</th>
            </tr>
          </thead>
          <tbody>
            {players.map((player, index) => (
              <LeaderboardRow
                key={player.userId}
                player={player}
                rank={startRank + index}
                isHighlighted={player.userId === currentUserId}
              />
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <motion.div className="flex items-center justify-between rounded-lg bg-slate-800/50 p-4">
        <span className="text-sm text-slate-400">
          Page {currentPage} of {totalPages} • {totalPlayers} total players
        </span>

        <div className="flex space-x-2">
          <Button
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="bg-slate-700 text-white hover:bg-slate-600 disabled:opacity-50"
            variant="secondary"
          >
            Previous
          </Button>

          <div className="flex items-center space-x-1">
            {Array.from({ length: Math.min(5, totalPages) }).map((_, i) => {
              const pageNum = i + 1
              return (
                <motion.button
                  key={pageNum}
                  onClick={() => onPageChange(pageNum)}
                  className={`h-8 w-8 rounded transition-colors ${
                    currentPage === pageNum
                      ? 'bg-blue-500 font-bold text-white'
                      : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                  }`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {pageNum}
                </motion.button>
              )
            })}
          </div>

          <Button
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="bg-slate-700 text-white hover:bg-slate-600 disabled:opacity-50"
            variant="secondary"
          >
            Next
          </Button>
        </div>
      </motion.div>
    </motion.div>
  )
}
