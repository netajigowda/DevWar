import { Logger } from '../utils/logger'

/**
 * Matchmaking Event Handlers
 * 
 * Handles matchmaking-related socket events:
 * - Queue for matchmaking (skill-based or random)
 * - Dequeue from matchmaking
 * - Queue statistics and player counts
 * - Match found notifications
 */

export function registerMatchmakingHandlers(io, socket) {
  const logger = new Logger('MatchmakingHandlers')
  const matchmakingService = socket.data.matchmakingService

  /**
   * Join matchmaking queue
   * Supports both skill-based and random matchmaking
   */
  socket.on('matchmaking:queue', (config, callback) => {
    try {
      const success = matchmakingService.addToQueue(socket, {
        userId: socket.data.userId,
        username: config.username,
        avatar: config.avatar,
        elo: config.elo,
        preferredLanguages: config.preferredLanguages,
        eloRange: config.eloRange || 150,
        matchmakingMode: config.matchmakingMode || 'skill-based', // 'skill-based' or 'random'
      })

      if (success) {
        const queueStatus = matchmakingService.getQueueStatus()
        socket.emit('matchmaking:queue_success', queueStatus)
        callback?.({ success: true, queueStatus })
        logger.info(`User ${socket.data.userId} joined matchmaking queue (${config.matchmakingMode})`)
      } else {
        callback?.({ success: false, error: 'Failed to join queue' })
      }
    } catch (error) {
      logger.error('Matchmaking queue error:', error)
      callback?.({ success: false, error: error.message })
    }
  })

  /**
   * Leave matchmaking queue
   */
  socket.on('matchmaking:dequeue', (callback) => {
    try {
      const success = matchmakingService.removeFromQueue(socket.id)

      if (success) {
        const queueStatus = matchmakingService.getQueueStatus()
        io.emit('matchmaking:queue_stats', queueStatus)
      }

      callback?.({ success })
      logger.info(`User ${socket.data.userId} left matchmaking queue`)
    } catch (error) {
      logger.error('Matchmaking dequeue error:', error)
      callback?.({ success: false, error: error.message })
    }
  })

  /**
   * Cancel matchmaking
   */
  socket.on('matchmaking:cancel', (callback) => {
    try {
      matchmakingService.removeFromQueue(socket.id)
      callback?.({ success: true })
      logger.info(`User ${socket.data.userId} cancelled matchmaking`)
    } catch (error) {
      logger.error('Matchmaking cancel error:', error)
      callback?.({ success: false, error: error.message })
    }
  })

  /**
   * Get current queue statistics
   */
  socket.on('matchmaking:get_stats', (callback) => {
    try {
      const stats = matchmakingService.getQueueStatus()
      callback?.({ success: true, stats })
    } catch (error) {
      logger.error('Get stats error:', error)
      callback?.({ success: false, error: error.message })
    }
  })

  /**
   * Get online player count
   */
  socket.on('matchmaking:get_online_count', (callback) => {
    try {
      const count = matchmakingService.getOnlinePlayerCount()
      callback?.({ success: true, count })
    } catch (error) {
      logger.error('Get online count error:', error)
      callback?.({ success: false, error: error.message })
    }
  })

  /**
   * Get detailed queue information
   */
  socket.on('matchmaking:get_queue_info', (callback) => {
    try {
      const info = matchmakingService.getQueueInfo()
      callback?.({ success: true, info })
    } catch (error) {
      logger.error('Get queue info error:', error)
      callback?.({ success: false, error: error.message })
    }
  })

  /**
   * Handle match found (client acknowledgement)
   */
  socket.on('matchmaking:ack', ({ roomId }, callback) => {
    try {
      // Client has acknowledged the match
      // Can be used for additional setup or validation
      callback?.({ success: true })
      logger.info(`User ${socket.data.userId} acknowledged match ${roomId}`)
    } catch (error) {
      logger.error('Matchmaking ack error:', error)
      callback?.({ success: false, error: error.message })
    }
  })

  /**
   * Handle player disconnect from queue
   */
  socket.on('disconnect', () => {
    const socketId = socket.id
    matchmakingService.removeFromQueue(socketId)
    logger.info(`User ${socket.data.userId} disconnected, removed from queue`)
  })
}
