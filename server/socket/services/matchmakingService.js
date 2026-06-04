import { Logger } from '../utils/logger'
import { v4 as uuidv4 } from 'uuid'
import QueueManager from './queueManager'

/**
 * Matchmaking Service
 * 
 * Handles opponent matching based on ELO rating
 * Implements queue management and match notifications
 * Features:
 * - Skill-based matching
 * - Random matching
 * - Online player tracking
 * - Queue statistics
 * - Automatic matchmaking with timeouts
 */

class MatchmakingService {
  constructor(io, roomManager) {
    this.io = io
    this.roomManager = roomManager
    this.queueManager = new QueueManager()
    this.logger = new Logger('MatchmakingService')
    this.matchCooldown = new Map() // userId -> timestamp
    this.COOLDOWN_MS = 5000 // 5 seconds cooldown
    this.matchingInterval = null
    this.MATCHING_CHECK_INTERVAL = 2000 // Check for matches every 2 seconds
    this.MAX_QUEUE_TIME = 60000 // 60 seconds max wait time
  }

  /**
   * Add user to matchmaking queue
   */
  addToQueue(socket, config = {}) {
    const { userId, username, avatar, elo, preferredLanguages, matchmakingMode } = config

    if (!userId) {
      this.logger.warn('Cannot add to queue: missing userId')
      return false
    }

    // Check cooldown
    const lastMatch = this.matchCooldown.get(userId)
    if (lastMatch && Date.now() - lastMatch < this.COOLDOWN_MS) {
      this.logger.warn(`User ${userId} is on cooldown`)
      return false
    }

    // Track as online player
    this.queueManager.addOnlinePlayer(userId, {
      socketId: socket.id,
      username,
      avatar,
      elo: elo || 1000,
    })

    // Add to queue
    const playerData = {
      userId,
      username,
      avatar,
      elo: elo || 1000,
      preferredLanguages: preferredLanguages || ['javascript'],
      matchmakingMode: matchmakingMode || 'skill-based',
      eloRange: config.eloRange || 150,
    }

    const success = this.queueManager.addToQueue(socket.id, playerData)

    if (success) {
      this.logger.info(`User ${userId} added to queue`, { elo: playerData.elo })
      this.broadcastQueueStats()
    }

    return success
  }

  /**
   * Remove user from matchmaking queue
   */
  removeFromQueue(socketId) {
    const entry = this.queueManager.getQueueEntry(socketId)
    if (entry) {
      this.queueManager.removeFromQueue(socketId)
      this.queueManager.removeOnlinePlayer(entry.userId)
      this.logger.info(`User ${entry.userId} removed from queue`)
      this.broadcastQueueStats()
      return true
    }
    return false
  }

  /**
   * Find a match for users in queue
   * Called periodically to create matches
   */
  processMatching() {
    if (this.queueManager.getQueueLength() < 2) {
      return
    }

    // Try to find matches
    const queue = this.queueManager.getAllQueueEntries()
    
    // Group by matchmaking mode
    const skillBasedPlayers = queue.filter(p => p.matchmakingMode === 'skill-based')
    const randomPlayers = queue.filter(p => p.matchmakingMode === 'random')

    // Process skill-based matching
    while (skillBasedPlayers.length >= 2) {
      const match = this.queueManager.findSkillBasedMatch(this.MAX_QUEUE_TIME)
      if (match) {
        const [player1, player2] = match
        this.createMatch(player1.socketId, player2.socketId)
        
        // Remove matched players from the array
        skillBasedPlayers.splice(skillBasedPlayers.indexOf(player1), 1)
        skillBasedPlayers.splice(skillBasedPlayers.indexOf(player2), 1)
      } else {
        break
      }
    }

    // Process random matching
    while (randomPlayers.length >= 2) {
      const match = this.queueManager.findRandomMatch()
      if (match) {
        const [player1, player2] = match
        this.createMatch(player1.socketId, player2.socketId)
        
        // Remove matched players from the array
        randomPlayers.splice(randomPlayers.indexOf(player1), 1)
        randomPlayers.splice(randomPlayers.indexOf(player2), 1)
      } else {
        break
      }
    }
  }

  /**
   * Create a match between two users
   */
  createMatch(socketId1, socketId2) {
    const entry1 = this.queueManager.getQueueEntry(socketId1)
    const entry2 = this.queueManager.getQueueEntry(socketId2)

    if (!entry1 || !entry2) {
      this.logger.warn('Cannot create match: one or both entries not found')
      return null
    }

    // Remove both from queue
    this.queueManager.removeFromQueue(socketId1)
    this.queueManager.removeFromQueue(socketId2)

    // Set cooldown
    this.matchCooldown.set(entry1.userId, Date.now())
    this.matchCooldown.set(entry2.userId, Date.now())

    // Create room
    const roomId = `battle-${uuidv4()}`
    const room = this.roomManager.createRoom({
      roomId,
      name: `${entry1.username} vs ${entry2.username}`,
      maxPlayers: 2,
      metadata: {
        matchmaking: true,
        elo1: entry1.elo,
        elo2: entry2.elo,
        matchType: 'competitive',
      },
    })

    // Add players to room
    const socket1 = this.io.sockets.sockets.get(socketId1)
    const socket2 = this.io.sockets.sockets.get(socketId2)

    if (socket1) {
      socket1.join(roomId)
      this.roomManager.addUserToRoom(roomId, socketId1, {
        userId: entry1.userId,
        username: entry1.username,
        avatar: entry1.avatar,
        elo: entry1.elo,
      })
    }

    if (socket2) {
      socket2.join(roomId)
      this.roomManager.addUserToRoom(roomId, socketId2, {
        userId: entry2.userId,
        username: entry2.username,
        avatar: entry2.avatar,
        elo: entry2.elo,
      })
    }

    // Notify both players
    const matchData = {
      roomId,
      opponent: {
        userId: entry2.userId,
        username: entry2.username,
        avatar: entry2.avatar,
        elo: entry2.elo,
      },
      waitTime: Date.now() - entry1.queuedAt,
    }

    if (socket1) {
      socket1.emit('matchmaking:found', matchData)
    }

    if (socket2) {
      socket2.emit('matchmaking:found', {
        roomId,
        opponent: {
          userId: entry1.userId,
          username: entry1.username,
          avatar: entry1.avatar,
          elo: entry1.elo,
        },
        waitTime: Date.now() - entry2.queuedAt,
      })
    }

    // Record match
    this.queueManager.recordMatch({
      roomId,
      player1: { userId: entry1.userId, elo: entry1.elo },
      player2: { userId: entry2.userId, elo: entry2.elo },
      startTime: Date.now(),
    })

    this.logger.info(`Match created: ${roomId}`, {
      player1: entry1.username,
      player2: entry2.username,
      eloDiff: Math.abs(entry1.elo - entry2.elo),
    })

    this.broadcastQueueStats()
    return room
  }

  /**
   * Get queue status
   */
  getQueueStatus() {
    const stats = this.queueManager.getQueueStats()
    return {
      size: stats.queueSize,
      onlinePlayerCount: stats.onlinePlayerCount,
      avgWaitTime: stats.avgWaitTime,
      eloDistribution: stats.eloDistribution,
    }
  }

  /**
   * Broadcast queue statistics to all connected clients
   */
  broadcastQueueStats() {
    const stats = this.getQueueStatus()
    this.io.emit('matchmaking:queue_stats', stats)
  }

  /**
   * Get queue information
   */
  getQueueInfo() {
    const entries = this.queueManager.getAllQueueEntries()
    return {
      queueSize: entries.length,
      entries: entries.map(entry => ({
        userId: entry.userId,
        username: entry.username,
        elo: entry.elo,
        waitTime: Math.round((Date.now() - entry.queuedAt) / 1000),
        mode: entry.matchmakingMode,
      })),
    }
  }

  /**
   * Get online player count
   */
  getOnlinePlayerCount() {
    return this.queueManager.getOnlinePlayerCount()
  }

  /**
   * Clean up old queue entries (older than 5 minutes)
   */
  cleanup() {
    const now = Date.now()
    const TIMEOUT = 5 * 60 * 1000 // 5 minutes
    const entries = this.queueManager.getAllQueueEntries()

    entries.forEach((entry) => {
      if (now - entry.queuedAt > TIMEOUT) {
        this.queueManager.removeFromQueue(entry.socketId)
        this.queueManager.removeOnlinePlayer(entry.userId)
        this.logger.info(`Removed stale queue entry: ${entry.userId}`)
      }
    })

    this.broadcastQueueStats()
  }

  /**
   * Start automatic matching and cleanup
   */
  start() {
    this.logger.info('Starting matchmaking service')

    // Process matching every interval
    this.matchingInterval = setInterval(() => {
      this.processMatching()
    }, this.MATCHING_CHECK_INTERVAL)

    // Cleanup every minute
    this.cleanupInterval = setInterval(() => {
      this.cleanup()
    }, 60000)

    // Broadcast stats every 5 seconds
    this.statsInterval = setInterval(() => {
      this.broadcastQueueStats()
    }, 5000)
  }

  /**
   * Stop the matchmaking service
   */
  stop() {
    this.logger.info('Stopping matchmaking service')
    
    if (this.matchingInterval) {
      clearInterval(this.matchingInterval)
    }
    if (this.cleanupInterval) {
      clearInterval(this.cleanupInterval)
    }
    if (this.statsInterval) {
      clearInterval(this.statsInterval)
    }
  }
}

export default MatchmakingService
