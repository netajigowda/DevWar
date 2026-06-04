import { Logger } from '../utils/logger'
import { TypingService } from '../services/typingService'

/**
 * Typing Indicator Event Handlers
 * 
 * Handles typing-related socket events:
 * - Start typing
 * - Stop typing
 * - Typing status updates
 */

// Initialize typing service (singleton per server)
let typingService = null

export function registerTypingHandlers(io, socket) {
  const logger = new Logger('TypingHandlers')
  const roomManager = socket.data.roomManager

  // Initialize service if needed
  if (!typingService) {
    typingService = new TypingService(io, roomManager)
  }

  /**
   * User starts typing
   */
  socket.on('typing:start', ({ roomId }, callback) => {
    try {
      const success = typingService.startTyping(roomId, socket.id)
      
      callback?.({ success })
      logger.debug(`Typing started for ${socket.id} in room ${roomId}`)
    } catch (error) {
      logger.error('Typing start error:', error)
      callback?.({ success: false, error: error.message })
    }
  })

  /**
   * User stops typing
   */
  socket.on('typing:stop', ({ roomId }, callback) => {
    try {
      const success = typingService.stopTyping(roomId, socket.id)
      
      callback?.({ success })
      logger.debug(`Typing stopped for ${socket.id} in room ${roomId}`)
    } catch (error) {
      logger.error('Typing stop error:', error)
      callback?.({ success: false, error: error.message })
    }
  })

  // Initialize typing service for rooms user joins
  socket.on('room:join', ({ roomId }) => {
    typingService.initializeRoom(roomId)
  })

  // Cleanup on disconnect
  socket.on('disconnect', () => {
    const userRooms = roomManager.getUserRooms(socket.id)
    userRooms.forEach(room => {
      typingService.removeUser(room.id, socket.id)
    })
  })
}

export { typingService }
