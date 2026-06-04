/**
 * Socket.IO Server Entry Point
 * 
 * This is the main entry point for the Socket.IO server.
 * Import and use this in your Express app or run standalone.
 */

export { io, roomManager, matchmakingService } from './server'
export { SocketEvents } from './events/socketEvents'
export { RoomManager } from './services/roomManager'
export { MatchmakingService } from './services/matchmakingService'
export { CodeSyncService } from './services/codeSyncService'
export { TimerService } from './services/timerService'
export { TypingService } from './services/typingService'
export { Logger } from './utils/logger'
export {
  authenticateSocket,
  rateLimit,
  cleanupRateLimits,
  validateRoomId,
  validateUserData,
  validateCodeData,
  validateMatchmakingConfig,
  validateEvent,
  sanitizeInput,
} from './middleware'
