import { Logger } from '../utils/logger'

/**
 * Queue Manager Service
 * 
 * Manages the matchmaking queue with:
 * - Player queue tracking
 * - Online player counts
 * - Skill-based and random matching algorithms
 * - Queue statistics and analytics
 */

class QueueManager {
  constructor() {
    this.queue = new Map() // socketId -> QueueEntry
    this.onlinePlayers = new Map() // userId -> PlayerInfo
    this.logger = new Logger('QueueManager')
    this.matchHistory = [] // Track recent matches for analytics
    this.MAX_HISTORY = 1000 // Keep last 1000 matches
  }

  /**
   * Add player to queue
   */
  addToQueue(socketId, playerData) {
    if (this.queue.has(socketId)) {
      this.logger.warn(`Player ${socketId} already in queue`)
      return false
    }

    const queueEntry = {
      socketId,
      userId: playerData.userId,
      username: playerData.username,
      avatar: playerData.avatar,
      elo: playerData.elo || 1000,
      preferredLanguages: playerData.preferredLanguages || ['javascript'],
      eloRange: playerData.eloRange || 150, // ELO range for skill-based matching
      queuedAt: Date.now(),
      matchmakingMode: playerData.matchmakingMode || 'skill-based', // 'skill-based' or 'random'
      waitTime: 0,
    }

    this.queue.set(socketId, queueEntry)
    this.logger.info(`Player ${socketId} added to queue. Queue size: ${this.queue.size}`)

    return true
  }

  /**
   * Remove player from queue
   */
  removeFromQueue(socketId) {
    const removed = this.queue.delete(socketId)
    if (removed) {
      this.logger.info(`Player ${socketId} removed from queue. Queue size: ${this.queue.size}`)
    }
    return removed
  }

  /**
   * Track online player
   */
  addOnlinePlayer(userId, playerData) {
    this.onlinePlayers.set(userId, {
      ...playerData,
      lastSeen: Date.now(),
    })
    this.logger.debug(`Player ${userId} marked online. Total online: ${this.onlinePlayers.size}`)
  }

  /**
   * Remove online player
   */
  removeOnlinePlayer(userId) {
    const removed = this.onlinePlayers.delete(userId)
    if (removed) {
      this.logger.debug(`Player ${userId} marked offline. Total online: ${this.onlinePlayers.size}`)
    }
    return removed
  }

  /**
   * Get online player count
   */
  getOnlinePlayerCount() {
    return this.onlinePlayers.size
  }

  /**
   * Get queue length
   */
  getQueueLength() {
    return this.queue.size
  }

  /**
   * Get queue statistics
   */
  getQueueStats() {
    const queueEntries = Array.from(this.queue.values())
    const waitTimes = queueEntries.map((entry) => Date.now() - entry.queuedAt)
    const avgWaitTime = waitTimes.length > 0 ? waitTimes.reduce((a, b) => a + b) / waitTimes.length : 0

    return {
      queueSize: this.queue.size,
      onlinePlayerCount: this.onlinePlayers.size,
      avgWaitTime: Math.round(avgWaitTime / 1000), // in seconds
      maxWaitTime: waitTimes.length > 0 ? Math.max(...waitTimes) / 1000 : 0,
      eloDistribution: this.getEloDistribution(),
    }
  }

  /**
   * Get ELO distribution in queue
   */
  getEloDistribution() {
    const entries = Array.from(this.queue.values())
    const distribution = {
      bronze: 0, // 0-1200
      silver: 0, // 1200-1400
      gold: 0, // 1400-1600
      platinum: 0, // 1600-1800
      diamond: 0, // 1800+
    }

    entries.forEach((entry) => {
      if (entry.elo < 1200) distribution.bronze++
      else if (entry.elo < 1400) distribution.silver++
      else if (entry.elo < 1600) distribution.gold++
      else if (entry.elo < 1800) distribution.platinum++
      else distribution.diamond++
    })

    return distribution
  }

  /**
   * Find skill-based match
   * Pairs players based on ELO rating within acceptable range
   */
  findSkillBasedMatch(maxWaitTime = 30000) {
    if (this.queue.size < 2) return null

    const now = Date.now()
    const entries = Array.from(this.queue.values())

    // Sort by wait time (longest waiting first)
    entries.sort((a, b) => b.queuedAt - a.queuedAt)

    // Find best match for the longest-waiting player
    const player1 = entries[0]
    
    for (let i = 1; i < entries.length; i++) {
      const player2 = entries[i]

      // Check ELO range
      const eloDiff = Math.abs(player1.elo - player2.elo)
      if (eloDiff > player1.eloRange && eloDiff > player2.eloRange) {
        continue
      }

      // Check if both players have been waiting longer than threshold
      const player1WaitTime = now - player1.queuedAt
      const player2WaitTime = now - player2.queuedAt

      // Accept match if both waiting > threshold or one waiting very long
      if (player1WaitTime > maxWaitTime / 2 || player2WaitTime > maxWaitTime / 2) {
        return [player1, player2]
      }

      // Relaxed matching after timeout
      if (player1WaitTime > maxWaitTime * 2 || player2WaitTime > maxWaitTime * 2) {
        return [player1, player2]
      }
    }

    // If no exact match found, match longest waiters
    if (entries[0] && entries[1]) {
      return [entries[0], entries[1]]
    }

    return null
  }

  /**
   * Find random match
   * Randomly pairs players from queue
   */
  findRandomMatch() {
    if (this.queue.size < 2) return null

    const entries = Array.from(this.queue.values())
    
    // Get two random players
    const idx1 = Math.floor(Math.random() * entries.length)
    let idx2 = Math.floor(Math.random() * entries.length)
    
    while (idx2 === idx1 && entries.length > 1) {
      idx2 = Math.floor(Math.random() * entries.length)
    }

    return [entries[idx1], entries[idx2]]
  }

  /**
   * Find match based on matchmaking mode
   */
  findMatch(mode = 'skill-based') {
    if (mode === 'random') {
      return this.findRandomMatch()
    }
    return this.findSkillBasedMatch()
  }

  /**
   * Record match result for analytics
   */
  recordMatch(match) {
    this.matchHistory.push({
      ...match,
      timestamp: Date.now(),
    })

    // Keep history size manageable
    if (this.matchHistory.length > this.MAX_HISTORY) {
      this.matchHistory.shift()
    }

    this.logger.debug(`Match recorded. Total matches: ${this.matchHistory.length}`)
  }

  /**
   * Get match statistics
   */
  getMatchStats() {
    const totalMatches = this.matchHistory.length
    const recentMatches = this.matchHistory.slice(-100) // Last 100 matches
    
    const avgMatchDuration = recentMatches.length > 0
      ? recentMatches.reduce((sum, m) => sum + (m.endTime - m.startTime), 0) / recentMatches.length
      : 0

    return {
      totalMatches,
      recentMatches: recentMatches.length,
      avgMatchDuration: Math.round(avgMatchDuration / 1000), // in seconds
    }
  }

  /**
   * Get player by socket ID
   */
  getQueueEntry(socketId) {
    return this.queue.get(socketId)
  }

  /**
   * Get all queue entries (for debugging)
   */
  getAllQueueEntries() {
    return Array.from(this.queue.values())
  }

  /**
   * Check if socket ID is in queue
   */
  isInQueue(socketId) {
    return this.queue.has(socketId)
  }

  /**
   * Clear queue (for testing/debugging)
   */
  clearQueue() {
    const size = this.queue.size
    this.queue.clear()
    this.logger.warn(`Queue cleared. Removed ${size} entries.`)
  }
}

export default QueueManager
