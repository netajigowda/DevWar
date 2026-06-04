import { Logger } from '../utils/logger'

/**
 * Leaderboard Event Handlers
 * 
 * Socket handlers for leaderboard queries and operations
 */

export function registerLeaderboardHandlers(io, socket) {
  const logger = new Logger('LeaderboardHandlers')
  const leaderboardService = socket.data.leaderboardService

  /**
   * Get global leaderboard
   */
  socket.on('leaderboard:get_global', (options, callback) => {
    try {
      const leaderboard = leaderboardService.getGlobalLeaderboard(options)
      callback?.({ success: true, data: leaderboard })
    } catch (error) {
      logger.error('Get global leaderboard error:', error)
      callback?.({ success: false, error: error.message })
    }
  })

  /**
   * Get tier-specific leaderboard
   */
  socket.on('leaderboard:get_tier', ({ tier, ...options }, callback) => {
    try {
      const leaderboard = leaderboardService.getTierLeaderboard(tier, options)
      callback?.({ success: true, data: leaderboard })
    } catch (error) {
      logger.error('Get tier leaderboard error:', error)
      callback?.({ success: false, error: error.message })
    }
  })

  /**
   * Get top players
   */
  socket.on('leaderboard:get_top_players', ({ limit = 50 }, callback) => {
    try {
      const topPlayers = leaderboardService.getTopPlayers(limit)
      callback?.({ success: true, data: topPlayers })
    } catch (error) {
      logger.error('Get top players error:', error)
      callback?.({ success: false, error: error.message })
    }
  })

  /**
   * Get player rank information
   */
  socket.on('leaderboard:get_player_rank', ({ userId }, callback) => {
    try {
      const rank = leaderboardService.getPlayerRank(userId)

      if (!rank) {
        return callback?.({ success: false, error: 'Player not found' })
      }

      callback?.({ success: true, data: rank })
    } catch (error) {
      logger.error('Get player rank error:', error)
      callback?.({ success: false, error: error.message })
    }
  })

  /**
   * Get leaderboard statistics
   */
  socket.on('leaderboard:get_stats', (callback) => {
    try {
      const stats = leaderboardService.getLeaderboardStats()
      callback?.({ success: true, data: stats })
    } catch (error) {
      logger.error('Get leaderboard stats error:', error)
      callback?.({ success: false, error: error.message })
    }
  })

  /**
   * Get players near a specific rank
   */
  socket.on('leaderboard:get_near_rank', ({ userId, range = 5 }, callback) => {
    try {
      const nearbyPlayers = leaderboardService.getPlayersNearRank(userId, range)

      if (!nearbyPlayers) {
        return callback?.({ success: false, error: 'Player not found' })
      }

      callback?.({ success: true, data: nearbyPlayers })
    } catch (error) {
      logger.error('Get players near rank error:', error)
      callback?.({ success: false, error: error.message })
    }
  })

  /**
   * Get tier distribution
   */
  socket.on('leaderboard:get_tier_distribution', (callback) => {
    try {
      const distribution = leaderboardService.getTierDistribution()
      callback?.({ success: true, data: distribution })
    } catch (error) {
      logger.error('Get tier distribution error:', error)
      callback?.({ success: false, error: error.message })
    }
  })

  /**
   * Get filtered leaderboard
   */
  socket.on('leaderboard:get_filtered', (filters, callback) => {
    try {
      const leaderboard = leaderboardService.getFilteredLeaderboard(filters)
      callback?.({ success: true, data: leaderboard })
    } catch (error) {
      logger.error('Get filtered leaderboard error:', error)
      callback?.({ success: false, error: error.message })
    }
  })

  /**
   * Stream leaderboard updates for current page
   */
  socket.on('leaderboard:subscribe_updates', ({ pageSize = 50 }) => {
    try {
      socket.join(`leaderboard:updates`)
      logger.info(`User ${socket.data.userId} subscribed to leaderboard updates`)
    } catch (error) {
      logger.error('Subscribe to updates error:', error)
    }
  })

  /**
   * Unsubscribe from leaderboard updates
   */
  socket.on('leaderboard:unsubscribe_updates', () => {
    try {
      socket.leave(`leaderboard:updates`)
      logger.info(`User ${socket.data.userId} unsubscribed from leaderboard updates`)
    } catch (error) {
      logger.error('Unsubscribe from updates error:', error)
    }
  })
}
