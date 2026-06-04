import { Logger } from '../utils/logger'

/**
 * Leaderboard Service
 * 
 * Maintains sorted global rankings and statistics
 * Features:
 * - Global player rankings sorted by ELO
 * - Tier-specific leaderboards
 * - Top player caching
 * - Player search and filtering
 * - Regional leaderboards (future)
 * - Seasonal rankings (future)
 */

class LeaderboardService {
  constructor(rankingService) {
    this.rankingService = rankingService
    this.logger = new Logger('LeaderboardService')
    
    // Store all players for ranking
    this.players = new Map() // userId -> playerData
    
    // Cached sorted leaderboards
    this.globalLeaderboard = [] // Cached global ranking
    this.tierLeaderboards = new Map() // tier -> [players]
    this.cache = {
      lastUpdate: Date.now(),
      ttl: 5000, // Cache TTL: 5 seconds
    }
    
    // Top players cache (top 100)
    this.topPlayersCache = {
      global: [],
      byTier: {},
    }

    // Player rank position cache for quick lookups
    this.rankPositions = new Map() // userId -> position
  }

  /**
   * Add or update player in leaderboard
   */
  addOrUpdatePlayer(playerData) {
    this.players.set(playerData.userId, playerData)
    this.invalidateCache()
    this.logger.debug(`Player ${playerData.userId} added/updated in leaderboard`)
  }

  /**
   * Remove player from leaderboard
   */
  removePlayer(userId) {
    this.players.delete(userId)
    this.invalidateCache()
    this.logger.debug(`Player ${userId} removed from leaderboard`)
  }

  /**
   * Invalidate cache to trigger recalculation
   */
  invalidateCache() {
    this.cache.lastUpdate = Date.now() - this.cache.ttl
  }

  /**
   * Check if cache is valid
   */
  isCacheValid() {
    return Date.now() - this.cache.lastUpdate < this.cache.ttl
  }

  /**
   * Build global leaderboard
   */
  buildGlobalLeaderboard() {
    // Sort players by ELO (descending) then by wins (descending)
    const players = Array.from(this.players.values())
      .sort((a, b) => {
        if (b.elo !== a.elo) {
          return b.elo - a.elo
        }
        return (b.wins || 0) - (a.wins || 0)
      })
      .map((player, index) => ({
        ...player,
        globalRank: index + 1,
      }))

    return players
  }

  /**
   * Build tier-specific leaderboards
   */
  buildTierLeaderboards() {
    const tierBoards = new Map()

    const tiers = this.rankingService.getAllTiers()
    tiers.forEach((tier) => {
      const tierPlayers = Array.from(this.players.values())
        .filter((p) => {
          const playerTier = this.rankingService.getTierFromElo(p.elo).key
          return playerTier === tier.key
        })
        .sort((a, b) => {
          if (b.elo !== a.elo) {
            return b.elo - a.elo
          }
          return (b.wins || 0) - (a.wins || 0)
        })
        .map((player, index) => ({
          ...player,
          tierRank: index + 1,
        }))

      tierBoards.set(tier.key, tierPlayers)
    })

    return tierBoards
  }

  /**
   * Get global leaderboard with filtering and pagination
   */
  getGlobalLeaderboard(options = {}) {
    const { limit = 100, offset = 0, onlyRanked = true } = options

    // Use cached or build new
    if (!this.isCacheValid()) {
      this.globalLeaderboard = this.buildGlobalLeaderboard()
      this.tierLeaderboards = this.buildTierLeaderboards()
      this.cache.lastUpdate = Date.now()
      this.updateRankPositions()
    }

    let leaderboard = this.globalLeaderboard

    if (onlyRanked) {
      leaderboard = leaderboard.filter((p) =>
        this.rankingService.isRanked(p)
      )
    }

    const paginated = leaderboard.slice(offset, offset + limit)

    return {
      players: paginated.map(p => this.rankingService.getPlayerStats(p)),
      total: leaderboard.length,
      limit,
      offset,
      hasMore: offset + limit < leaderboard.length,
    }
  }

  /**
   * Get tier-specific leaderboard
   */
  getTierLeaderboard(tierKey, options = {}) {
    const { limit = 50, offset = 0, onlyRanked = true } = options

    if (!this.isCacheValid()) {
      this.tierLeaderboards = this.buildTierLeaderboards()
      this.cache.lastUpdate = Date.now()
    }

    let tierBoard = this.tierLeaderboards.get(tierKey) || []

    if (onlyRanked) {
      tierBoard = tierBoard.filter((p) =>
        this.rankingService.isRanked(p)
      )
    }

    const paginated = tierBoard.slice(offset, offset + limit)

    return {
      tier: tierKey,
      players: paginated.map(p => this.rankingService.getPlayerStats(p)),
      total: tierBoard.length,
      limit,
      offset,
      hasMore: offset + limit < tierBoard.length,
    }
  }

  /**
   * Get top players (fastest)
   */
  getTopPlayers(limit = 50) {
    if (!this.isCacheValid()) {
      const global = this.buildGlobalLeaderboard()
      this.topPlayersCache.global = global
        .slice(0, 100)
        .map(p => this.rankingService.getPlayerStats(p))
    }

    return this.topPlayersCache.global.slice(0, limit)
  }

  /**
   * Get top players by tier
   */
  getTopPlayersByTier(tierKey, limit = 20) {
    if (!this.isCacheValid()) {
      this.tierLeaderboards = this.buildTierLeaderboards()
    }

    const tierBoard = this.tierLeaderboards.get(tierKey) || []
    return tierBoard
      .slice(0, Math.min(limit, tierBoard.length))
      .map(p => this.rankingService.getPlayerStats(p))
  }

  /**
   * Search for player and get their rank
   */
  getPlayerRank(userId) {
    if (!this.players.has(userId)) {
      return null
    }

    if (!this.isCacheValid()) {
      this.globalLeaderboard = this.buildGlobalLeaderboard()
      this.cache.lastUpdate = Date.now()
      this.updateRankPositions()
    }

    const playerIndex = this.globalLeaderboard.findIndex(
      (p) => p.userId === userId
    )

    if (playerIndex === -1) {
      return null
    }

    const playerData = this.globalLeaderboard[playerIndex]
    const tier = this.rankingService.getTierFromElo(playerData.elo)
    const tierBoard = this.tierLeaderboards.get(tier.key) || []
    const tierRank = tierBoard.findIndex((p) => p.userId === userId) + 1

    return {
      globalRank: playerIndex + 1,
      globalTotal: this.globalLeaderboard.length,
      tierRank,
      tierTotal: tierBoard.length,
      player: this.rankingService.getPlayerStats(playerData),
      percentile: Math.round(
        ((this.globalLeaderboard.length - playerIndex) /
          this.globalLeaderboard.length) *
        100
      ),
    }
  }

  /**
   * Update rank positions cache
   */
  updateRankPositions() {
    this.rankPositions.clear()
    this.globalLeaderboard.forEach((player, index) => {
      this.rankPositions.set(player.userId, index + 1)
    })
  }

  /**
   * Get leaderboard stats summary
   */
  getLeaderboardStats() {
    const players = Array.from(this.players.values())
    const rankedPlayers = players.filter((p) =>
      this.rankingService.isRanked(p)
    )

    const eloList = rankedPlayers.map((p) => p.elo)
    const avgElo = eloList.length > 0
      ? Math.round(eloList.reduce((a, b) => a + b) / eloList.length)
      : 0

    const sortedByMatches = players.sort((a, b) => (b.totalMatches || 0) - (a.totalMatches || 0))
    const topContestants = sortedByMatches.slice(0, 3)

    return {
      totalPlayers: players.length,
      rankedPlayers: rankedPlayers.length,
      totalMatches: players.reduce((sum, p) => sum + (p.totalMatches || 0), 0),
      averageElo: avgElo,
      maxElo: Math.max(...eloList),
      minElo: eloList.length > 0 ? Math.min(...eloList) : 0,
      topContestants: topContestants.map(p => this.rankingService.getPlayerStats(p)),
    }
  }

  /**
   * Get players near a specific rank
   */
  getPlayersNearRank(userId, range = 5) {
    const playerRank = this.getPlayerRank(userId)
    if (!playerRank) {
      return null
    }

    const start = Math.max(0, playerRank.globalRank - range - 1)
    const end = Math.min(
      this.globalLeaderboard.length,
      playerRank.globalRank + range
    )

    const nearbyPlayers = this.globalLeaderboard.slice(start, end)

    return nearbyPlayers.map(p => this.rankingService.getPlayerStats(p))
  }

  /**
   * Get tier distribution stats
   */
  getTierDistribution() {
    const distribution = {}

    this.rankingService.getAllTiers().forEach((tier) => {
      const count = Array.from(this.players.values()).filter((p) => {
        const playerTier = this.rankingService.getTierFromElo(p.elo).key
        return playerTier === tier.key
      }).length

      distribution[tier.key] = {
        name: tier.name,
        color: tier.color,
        count,
        percentage: this.players.size > 0 ? Math.round((count / this.players.size) * 100) : 0,
      }
    })

    return distribution
  }

  /**
   * Get leaderboard for specific filters
   */
  getFilteredLeaderboard(filters = {}) {
    const {
      tier = null,
      minMatches = 0,
      sortBy = 'elo', // 'elo', 'wins', 'matches', 'winrate'
      limit = 50,
      offset = 0,
    } = filters

    let players = Array.from(this.players.values())

    // Filter by tier
    if (tier) {
      players = players.filter((p) => {
        const playerTier = this.rankingService.getTierFromElo(p.elo).key
        return playerTier === tier
      })
    }

    // Filter by minimum matches
    players = players.filter((p) => (p.totalMatches || 0) >= minMatches)

    // Sort
    switch (sortBy) {
      case 'wins':
        players.sort((a, b) => (b.wins || 0) - (a.wins || 0))
        break
      case 'matches':
        players.sort((a, b) => (b.totalMatches || 0) - (a.totalMatches || 0))
        break
      case 'winrate':
        players.sort(
          (a, b) =>
            this.rankingService.calculateWinRate(b) -
            this.rankingService.calculateWinRate(a)
        )
        break
      case 'elo':
      default:
        players.sort((a, b) => b.elo - a.elo)
    }

    const paginated = players.slice(offset, offset + limit)

    return {
      players: paginated.map(p => this.rankingService.getPlayerStats(p)),
      total: players.length,
      limit,
      offset,
      hasMore: offset + limit < players.length,
    }
  }

  /**
   * Clear all data (for testing)
   */
  clear() {
    this.players.clear()
    this.globalLeaderboard = []
    this.tierLeaderboards.clear()
    this.topPlayersCache = { global: [], byTier: {} }
    this.rankPositions.clear()
    this.invalidateCache()
  }

  /**
   * Get all player count
   */
  getTotalPlayers() {
    return this.players.size
  }
}

export default LeaderboardService
