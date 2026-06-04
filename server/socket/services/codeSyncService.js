import { Logger } from '../utils/logger'

/**
 * Code Synchronization Service
 * 
 * Handles real-time code synchronization between players
 * Implements operational transformation for collaborative editing
 */

class CodeSyncService {
  constructor(io, roomManager) {
    this.io = io
    this.roomManager = roomManager
    this.logger = new Logger('CodeSyncService')
    this.codeStates = new Map() // roomId -> { socketId -> code }
    this.languageStates = new Map() // roomId -> { socketId -> language }
  }

  /**
   * Initialize code state for a room
   */
  initializeRoom(roomId) {
    this.codeStates.set(roomId, new Map())
    this.languageStates.set(roomId, new Map())
    this.logger.debug(`Code sync initialized for room: ${roomId}`)
  }

  /**
   * Clean up code state for a room
   */
  cleanupRoom(roomId) {
    this.codeStates.delete(roomId)
    this.languageStates.delete(roomId)
    this.logger.debug(`Code sync cleaned up for room: ${roomId}`)
  }

  /**
   * Update user's code in a room
   */
  updateCode(roomId, socketId, code, language) {
    const roomCodeStates = this.codeStates.get(roomId)
    const roomLanguageStates = this.languageStates.get(roomId)

    if (!roomCodeStates || !roomLanguageStates) {
      this.logger.warn(`Room not initialized for code sync: ${roomId}`)
      return false
    }

    roomCodeStates.set(socketId, code)
    if (language) {
      roomLanguageStates.set(socketId, language)
    }

    // Broadcast code update to opponent
    const opponent = this.roomManager.getOpponent(roomId, socketId)
    if (opponent) {
      const opponentSocket = this.io.sockets.sockets.get(opponent.socketId)
      if (opponentSocket) {
        opponentSocket.emit('code:sync:update', {
          socketId,
          code,
          language,
        })
      }
    }

    // Update room manager
    this.roomManager.updatePlayer(roomId, socketId, { code, language })

    return true
  }

  /**
   * Get user's code in a room
   */
  getCode(roomId, socketId) {
    const roomCodeStates = this.codeStates.get(roomId)
    if (!roomCodeStates) return null
    return roomCodeStates.get(socketId)
  }

  /**
   * Get all code states in a room
   */
  getAllCodes(roomId) {
    const roomCodeStates = this.codeStates.get(roomId)
    if (!roomCodeStates) return {}
    return Object.fromEntries(roomCodeStates)
  }

  /**
   * Handle language change
   */
  changeLanguage(roomId, socketId, language) {
    const roomLanguageStates = this.languageStates.get(roomId)
    if (!roomLanguageStates) return false

    roomLanguageStates.set(socketId, language)

    // Broadcast to opponent
    const opponent = this.roomManager.getOpponent(roomId, socketId)
    if (opponent) {
      const opponentSocket = this.io.sockets.sockets.get(opponent.socketId)
      if (opponentSocket) {
        opponentSocket.emit('code:language_change', {
          socketId,
          language,
        })
      }
    }

    this.logger.info(`Language changed to ${language} for ${socketId} in room ${roomId}`)
    return true
  }

  /**
   * Handle cursor movement
   */
  updateCursor(roomId, socketId, position) {
    const opponent = this.roomManager.getOpponent(roomId, socketId)
    if (opponent) {
      const opponentSocket = this.io.sockets.sockets.get(opponent.socketId)
      if (opponentSocket) {
        opponentSocket.emit('code:cursor_move', {
          socketId,
          position,
        })
      }
    }
  }

  /**
   * Handle selection change
   */
  updateSelection(roomId, socketId, selection) {
    const opponent = this.roomManager.getOpponent(roomId, socketId)
    if (opponent) {
      const opponentSocket = this.io.sockets.sockets.get(opponent.socketId)
      if (opponentSocket) {
        opponentSocket.emit('code:selection_change', {
          socketId,
          selection,
        })
      }
    }
  }

  /**
   * Request code sync from opponent
   */
  requestSync(roomId, socketId) {
    const opponent = this.roomManager.getOpponent(roomId, socketId)
    if (opponent) {
      const opponentSocket = this.io.sockets.sockets.get(opponent.socketId)
      if (opponentSocket) {
        opponentSocket.emit('code:sync:request', {
          socketId,
        })
      }
    }
  }

  /**
   * Remove user from code sync
   */
  removeUser(roomId, socketId) {
    const roomCodeStates = this.codeStates.get(roomId)
    const roomLanguageStates = this.languageStates.get(roomId)

    if (roomCodeStates) {
      roomCodeStates.delete(socketId)
    }
    if (roomLanguageStates) {
      roomLanguageStates.delete(socketId)
    }

    this.logger.debug(`User ${socketId} removed from code sync in room ${roomId}`)
  }
}

export default CodeSyncService
