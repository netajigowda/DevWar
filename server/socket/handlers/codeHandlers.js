import { Logger } from '../utils/logger'
import { CodeSyncService } from '../services/codeSyncService'

/**
 * Code Synchronization Event Handlers
 * 
 * Handles code-related socket events:
 * - Code sync updates
 * - Language changes
 * - Cursor movements
 * - Selection changes
 */

// Initialize code sync service (singleton per server)
let codeSyncService = null

export function registerCodeHandlers(io, socket) {
  const logger = new Logger('CodeHandlers')
  const roomManager = socket.data.roomManager

  // Initialize service if needed
  if (!codeSyncService) {
    codeSyncService = new CodeSyncService(io, roomManager)
  }

  /**
   * Sync code update
   */
  socket.on('code:sync', ({ roomId, code, language }, callback) => {
    try {
      const success = codeSyncService.updateCode(roomId, socket.id, code, language)
      
      callback?.({ success })
      logger.debug(`Code sync from ${socket.id} in room ${roomId}`)
    } catch (error) {
      logger.error('Code sync error:', error)
      callback?.({ success: false, error: error.message })
    }
  })

  /**
   * Request code sync from opponent
   */
  socket.on('code:sync:request', ({ roomId }, callback) => {
    try {
      codeSyncService.requestSync(roomId, socket.id)
      callback?.({ success: true })
    } catch (error) {
      logger.error('Code sync request error:', error)
      callback?.({ success: false, error: error.message })
    }
  })

  /**
   * Change programming language
   */
  socket.on('code:language_change', ({ roomId, language }, callback) => {
    try {
      const success = codeSyncService.changeLanguage(roomId, socket.id, language)
      
      callback?.({ success })
      logger.info(`Language changed to ${language} for ${socket.id} in room ${roomId}`)
    } catch (error) {
      logger.error('Language change error:', error)
      callback?.({ success: false, error: error.message })
    }
  })

  /**
   * Cursor movement
   */
  socket.on('code:cursor_move', ({ roomId, position }, callback) => {
    try {
      codeSyncService.updateCursor(roomId, socket.id, position)
      callback?.({ success: true })
    } catch (error) {
      logger.error('Cursor move error:', error)
      callback?.({ success: false, error: error.message })
    }
  })

  /**
   * Selection change
   */
  socket.on('code:selection_change', ({ roomId, selection }, callback) => {
    try {
      codeSyncService.updateSelection(roomId, socket.id, selection)
      callback?.({ success: true })
    } catch (error) {
      logger.error('Selection change error:', error)
      callback?.({ success: false, error: error.message })
    }
  })

  // Initialize code sync for rooms user joins
  socket.on('room:join', ({ roomId }) => {
    codeSyncService.initializeRoom(roomId)
  })

  // Cleanup on disconnect
  socket.on('disconnect', () => {
    const userRooms = roomManager.getUserRooms(socket.id)
    userRooms.forEach(room => {
      codeSyncService.removeUser(room.id, socket.id)
    })
  })
}

export { codeSyncService }
