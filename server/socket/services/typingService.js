import { Logger } from '../utils/logger'

/**
 * Typing Indicator Service
 * 
 * Handles real-time typing indicators between players
 * Broadcasts typing status to opponents
 */

class TypingService {
  constructor(io, roomManager) {
    this.io = io
    this.roomManager = roomManager
    this.logger = new Logger('TypingService')
    this.typingStates = new Map() // roomId -> { socketId -> { isTyping, lastActivity } }
    this.typingTimeouts = new Map() // roomId -> { socketId -> timeoutId }
  }

  /**
   * Initialize typing state for a room
   */
  initializeRoom(roomId) {
    this.typingStates.set(roomId, new Map())
    this.logger.debug(`Typing service initialized for room: ${roomId}`)
  }

  /**
   * Clean up typing state for a room
   */
  cleanupRoom(roomId) {
    const timeouts = this.typingTimeouts.get(roomId)
    if (timeouts) {
      timeouts.forEach(timeoutId => clearTimeout(timeoutId))
    }
    this.typingTimeouts.delete(roomId)
    this.typingStates.delete(roomId)
    this.logger.debug(`Typing service cleaned up for room: ${roomId}`)
  }

  /**
   * User starts typing
   */
  startTyping(roomId, socketId) {
    const roomStates = this.typingStates.get(roomId)
    if (!roomStates) {
      this.logger.warn(`Room not initialized for typing: ${roomId}`)
      return false
    }

    const state = roomStates.get(socketId) || { isTyping: false, lastActivity: 0 }
    
    // Only broadcast if state changed
    if (!state.isTyping) {
      state.isTyping = true
      state.lastActivity = Date.now()
      roomStates.set(socketId, state)

      // Update room manager
      this.roomManager.updatePlayer(roomId, socketId, { isTyping: true })

      // Broadcast to opponent
      this.broadcastTypingStatus(roomId, socketId, true)

      // Set timeout to auto-stop typing after inactivity
      this.setTypingTimeout(roomId, socketId)
    }

    return true
  }

  /**
   * User stops typing
   */
  stopTyping(roomId, socketId) {
    const roomStates = this.typingStates.get(roomId)
    if (!roomStates) return false

    const state = roomStates.get(socketId)
    if (state && state.isTyping) {
      state.isTyping = false
      state.lastActivity = Date.now()
      roomStates.set(socketId, state)

      // Clear timeout
      this.clearTypingTimeout(roomId, socketId)

      // Update room manager
      this.roomManager.updatePlayer(roomId, socketId, { isTyping: false })

      // Broadcast to opponent
      this.broadcastTypingStatus(roomId, socketId, false)
    }

    return true
  }

  /**
   * Set typing timeout (auto-stop after 3 seconds of inactivity)
   */
  setTypingTimeout(roomId, socketId) {
    this.clearTypingTimeout(roomId, socketId)

    const timeoutId = setTimeout(() => {
      this.stopTyping(roomId, socketId)
    }, 3000)

    const timeouts = this.typingTimeouts.get(roomId) || new Map()
    timeouts.set(socketId, timeoutId)
    this.typingTimeouts.set(roomId, timeouts)
  }

  /**
   * Clear typing timeout
   */
  clearTypingTimeout(roomId, socketId) {
    const timeouts = this.typingTimeouts.get(roomId)
    if (timeouts) {
      const timeoutId = timeouts.get(socketId)
      if (timeoutId) {
        clearTimeout(timeoutId)
        timeouts.delete(socketId)
      }
    }
  }

  /**
   * Broadcast typing status to opponent
   */
  broadcastTypingStatus(roomId, socketId, isTyping) {
    const opponent = this.roomManager.getOpponent(roomId, socketId)
    if (opponent) {
      const opponentSocket = this.io.sockets.sockets.get(opponent.socketId)
      if (opponentSocket) {
        opponentSocket.emit('typing:status', {
          socketId,
          isTyping,
        })
      }
    }
  }

  /**
   * Get typing status for a user
   */
  getTypingStatus(roomId, socketId) {
    const roomStates = this.typingStates.get(roomId)
    if (!roomStates) return false
    const state = roomStates.get(socketId)
    return state ? state.isTyping : false
  }

  /**
   * Remove user from typing service
   */
  removeUser(roomId, socketId) {
    this.clearTypingTimeout(roomId, socketId)

    const roomStates = this.typingStates.get(roomId)
    if (roomStates) {
      roomStates.delete(socketId)
    }

    this.logger.debug(`User ${socketId} removed from typing service in room ${roomId}`)
  }
}

export default TypingService
