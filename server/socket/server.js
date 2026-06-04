import { createServer } from 'http'
import { Server } from 'socket.io'
import { registerRoomHandlers } from './handlers/roomHandlers'
import { registerMatchmakingHandlers } from './handlers/matchmakingHandlers'
import { registerLeaderboardHandlers } from './handlers/leaderboardHandlers'
import { registerCodeHandlers } from './handlers/codeHandlers'
import { registerTimerHandlers } from './handlers/timerHandlers'
import { registerTypingHandlers } from './handlers/typingHandlers'
import { registerSubmissionHandlers } from './handlers/submissionHandlers'
import { RoomManager } from './services/roomManager'
import MatchmakingService from './services/matchmakingService'
import RankingService from './services/rankingService'
import LeaderboardService from './services/leaderboardService'
import { Logger } from './utils/logger'

/**
 * Socket.IO Server Setup for DevBattle
 * 
 * Features:
 * - Room-based communication
 * - Matchmaking system
 * - Real-time code synchronization
 * - Timer synchronization
 * - Typing indicators
 * - Reconnection handling
 * - Event-driven architecture
 */

const httpServer = createServer()
const io = new Server(httpServer, {
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    methods: ['GET', 'POST'],
    credentials: true,
  },
  transports: ['websocket', 'polling'],
  pingTimeout: 60000,
  pingInterval: 25000,
  maxHttpBufferSize: 1e6, // 1MB
})

// Initialize services
const roomManager = new RoomManager()
const matchmakingService = new MatchmakingService(io, roomManager)
const rankingService = new RankingService()
const leaderboardService = new LeaderboardService(rankingService)
const logger = new Logger('SocketServer')

// Middleware for authentication
io.use(async (socket, next) => {
  try {
    const { token, userId } = socket.handshake.auth
    
    if (!token || !userId) {
      logger.warn('Connection rejected: Missing authentication')
      return next(new Error('Authentication failed'))
    }

    // Validate token (implement your auth logic here)
    // const user = await validateToken(token)
    
    // Attach user data to socket
    socket.data.userId = userId
    socket.data.authenticated = true
    
    logger.info(`User ${userId} authenticated`)
    next()
  } catch (error) {
    logger.error('Authentication error:', error)
    next(new Error('Authentication failed'))
  }
})

// Connection handler
io.on('connection', (socket) => {
  logger.info(`Client connected: ${socket.id} (User: ${socket.data.userId})`)
  
  // Attach services to socket for handler access
  socket.data.roomManager = roomManager
  socket.data.matchmakingService = matchmakingService
    socket.data.rankingService = rankingService
    socket.data.leaderboardService = leaderboardService
  socket.data.logger = logger

  // Register all event handlers
  registerRoomHandlers(io, socket)
  registerMatchmakingHandlers(io, socket)
    registerLeaderboardHandlers(io, socket)
  registerCodeHandlers(io, socket)
  registerTimerHandlers(io, socket)
  registerTypingHandlers(io, socket)
  registerSubmissionHandlers(io, socket)

  // Handle disconnection
  socket.on('disconnect', (reason) => {
    logger.info(`Client disconnected: ${socket.id} (Reason: ${reason})`)
    
    // Clean up room memberships
    const rooms = Array.from(socket.rooms).filter(room => room !== socket.id)
    rooms.forEach(roomId => {
      roomManager.removeUserFromRoom(roomId, socket.id)
    })
    
    // Remove from matchmaking queue
    matchmakingService.removeFromQueue(socket.id)
  })

  // Handle reconnection attempts
  socket.on('reconnect_attempt', () => {
    logger.info(`Reconnection attempt: ${socket.id}`)
  })

  socket.on('reconnect', (attemptNumber) => {
    logger.info(`Reconnected after ${attemptNumber} attempts: ${socket.id}`)
  })

  // Error handling
  socket.on('error', (error) => {
    logger.error(`Socket error for ${socket.id}:`, error)
  })
})

// Server error handling
io.on('error', (error) => {
  logger.error('Server error:', error)
})

// Graceful shutdown
process.on('SIGTERM', () => {
  logger.info('SIGTERM received, shutting down gracefully')
  io.close(() => {
    logger.info('Socket.IO server closed')
    process.exit(0)
  })
})

process.on('SIGINT', () => {
  logger.info('SIGINT received, shutting down gracefully')
  io.close(() => {
    logger.info('Socket.IO server closed')
    process.exit(0)
  })
})

// Start server
const PORT = process.env.SOCKET_PORT || 3001
httpServer.listen(PORT, () => {
  logger.info(`Socket.IO server running on port ${PORT}`)
  
  // Start matchmaking service
  matchmakingService.start()
  logger.info('Matchmaking service started')
})

export { io, roomManager, matchmakingService }
