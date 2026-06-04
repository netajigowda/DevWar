import { Logger } from '../utils/logger'
import { TimerService } from '../services/timerService'

/**
 * Timer Event Handlers
 * 
 * Handles timer-related socket events:
 * - Start timer
 * - Timer ticks
 * - Pause/resume timer
 * - Timer sync
 */

// Initialize timer service (singleton per server)
let timerService = null

export function registerTimerHandlers(io, socket) {
  const logger = new Logger('TimerHandlers')
  const roomManager = socket.data.roomManager

  // Initialize service if needed
  if (!timerService) {
    timerService = new TimerService(io, roomManager)
  }

  /**
   * Start battle timer
   */
  socket.on('timer:start', ({ roomId, duration }, callback) => {
    try {
      const success = timerService.startTimer(roomId, duration)
      
      callback?.({ success })
      logger.info(`Timer started for room ${roomId} by ${socket.data.userId}`)
    } catch (error) {
      logger.error('Timer start error:', error)
      callback?.({ success: false, error: error.message })
    }
  })

  /**
   * Pause timer
   */
  socket.on('timer:pause', ({ roomId }, callback) => {
    try {
      const success = timerService.pauseTimer(roomId)
      
      callback?.({ success })
      logger.info(`Timer paused for room ${roomId} by ${socket.data.userId}`)
    } catch (error) {
      logger.error('Timer pause error:', error)
      callback?.({ success: false, error: error.message })
    }
  })

  /**
   * Resume timer
   */
  socket.on('timer:resume', ({ roomId }, callback) => {
    try {
      const success = timerService.resumeTimer(roomId)
      
      callback?.({ success })
      logger.info(`Timer resumed for room ${roomId} by ${socket.data.userId}`)
    } catch (error) {
      logger.error('Timer resume error:', error)
      callback?.({ success: false, error: error.message })
    }
  })

  /**
   * Request timer sync
   */
  socket.on('timer:sync', ({ roomId }, callback) => {
    try {
      const success = timerService.syncTimer(roomId, socket.id)
      
      callback?.({ success })
      logger.debug(`Timer sync requested for ${socket.id} in room ${roomId}`)
    } catch (error) {
      logger.error('Timer sync error:', error)
      callback?.({ success: false, error: error.message })
    }
  })

  /**
   * Get timer state
   */
  socket.on('timer:state', ({ roomId }, callback) => {
    try {
      const state = timerService.getTimerState(roomId)
      
      callback?.({ success: true, state })
    } catch (error) {
      logger.error('Timer state error:', error)
      callback?.({ success: false, error: error.message })
    }
  })

  // Cleanup on disconnect
  socket.on('disconnect', () => {
    const userRooms = roomManager.getUserRooms(socket.id)
    userRooms.forEach(room => {
      // Only cleanup if room is empty or user was the last active player
      if (room.players.size <= 1) {
        timerService.cleanup(room.id)
      }
    })
  })
}

export { timerService }
