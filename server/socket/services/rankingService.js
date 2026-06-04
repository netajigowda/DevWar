import { Logger } from '../utils/logger'

/**
 * Ranking Service
 * 
 * Handles ELO rating calculations, tier assignments, and player rankings
 * Features:
 * - ELO rating system with K-factor variations
 * - 6-tier ranking system (Bronze to Master)
 * - Win/loss tracking
 * - Rating adjustments for match outcomes
 */

class RankingService {
  constructor() {
    this.logger = new Logger('RankingService')
    
    // Tier definitions
    this.TIERS = {
      BRONZE: { name: 'Bronze', minElo: 0, maxElo: 1200, color: '#CD7F32' },
      SILVER: { name: 'Silver', minElo: 1200, maxElo: 1400, color: '#C0C0C0' },
      GOLD: { name: 'Gold', minElo: 1400, maxElo: 1600, color: '#FFD700' },
      PLATINUM: { name: 'Platinum', minElo: 1600, maxElo: 1800, color: '#E5E4E2' },
      DIAMOND: { name: 'Diamond', minElo: 1800, maxElo: 2000, color: '#B9F2FF' },
      MASTER: { name: 'Master', minElo: 2000, maxElo: Infinity, color: '#FF6B9D' },
    }

    // K-factor based on tier (higher K = more rating volatility)
    this.K_FACTORS = {
      BRONZE: 32,
      SILVER: 28,
      GOLD: 24,
      PLATINUM: 20,
      DIAMOND: 16,
      MASTER: 12,
    }

    // Default ELO for new players
    this.DEFAULT_ELO = 1000
    
    // Minimum and maximum ELO changes per match
    this.MIN_ELO_CHANGE = 1
    this.MAX_ELO_CHANGE = 100
  }

  /**
   * Get tier name from ELO rating
   */
  getTierFromElo(elo) {
    for (const [key, tier] of Object.entries(this.TIERS)) {
      if (elo >= tier.minElo && elo < tier.maxElo) {
        return { key, ...tier }
      }
    }
    return { key: 'MASTER', ...this.TIERS.MASTER }
  }

  /**
   * Get progress within current tier (0-100%)
   */
  getTierProgress(elo) {
    const tier = this.getTierFromElo(elo)
    if (tier.maxElo === Infinity) {
      return 100 // Master tier has no progress
    }
    
    const tierRange = tier.maxElo - tier.minElo
    const playerProgress = elo - tier.minElo
    
    return Math.min(100, Math.max(0, (playerProgress / tierRange) * 100))
  }

  /**
   * Calculate expected score (probability of winning)
   * Using Elo formula: EA = 1 / (1 + 10^((RB - RA) / 400))
   */
  calculateExpectedScore(playerElo, opponentElo) {
    const eloDiff = opponentElo - playerElo
    const expectedScore = 1 / (1 + Math.pow(10, eloDiff / 400))
    return expectedScore
  }

  /**
   * Calculate ELO change for a match result
   * Returns: { playerEloChange, opponentEloChange }
   */
  calculateEloChange(playerData, opponentData, result) {
    // result: 1 = win, 0 = loss, 0.5 = draw
    const playerTier = this.getTierFromElo(playerData.elo).key
    const opponentTier = this.getTierFromElo(opponentData.elo).key

    const playerKFactor = this.K_FACTORS[playerTier]
    const opponentKFactor = this.K_FACTORS[opponentTier]

    const playerExpected = this.calculateExpectedScore(playerData.elo, opponentData.elo)
    const opponentExpected = 1 - playerExpected

    // Calculate ELO changes
    let playerEloChange = Math.round(playerKFactor * (result - playerExpected))
    let opponentEloChange = Math.round(opponentKFactor * ((1 - result) - opponentExpected))

    // Clamp to min/max range
    playerEloChange = Math.max(
      this.MIN_ELO_CHANGE,
      Math.min(this.MAX_ELO_CHANGE, playerEloChange)
    )
    opponentEloChange = Math.max(
      this.MIN_ELO_CHANGE,
      Math.min(this.MAX_ELO_CHANGE, opponentEloChange)
    )

    return {
      playerEloChange,
      opponentEloChange,
      playerExpected: Math.round(playerExpected * 100),
      opponentExpected: Math.round(opponentExpected * 100),
    }
  }

  /**
   * Update player rating after match
   */
  updatePlayerRating(playerData, opponentData, won) {
    const result = won ? 1 : 0
    const changes = this.calculateEloChange(playerData, opponentData, result)

    const oldElo = playerData.elo
    const newElo = Math.max(0, playerData.elo + changes.playerEloChange)
    const oldTier = this.getTierFromElo(oldElo).key
    const newTier = this.getTierFromElo(newElo).key

    // Check for tier change
    const tierChanged = oldTier !== newTier
    const tierChangeDirection = this.TIERS[newTier].minElo > this.TIERS[oldTier].minElo ? 'up' : 'down'

    const updatedPlayer = {
      ...playerData,
      elo: newElo,
      totalMatches: (playerData.totalMatches || 0) + 1,
      wins: won ? (playerData.wins || 0) + 1 : playerData.wins || 0,
      losses: !won ? (playerData.losses || 0) + 1 : playerData.losses || 0,
      lastMatchDate: new Date().toISOString(),
    }

    this.logger.info(`Player ${playerData.userId} rating updated: ${oldElo} → ${newElo}`, {
      tierChanged,
      oldTier,
      newTier,
      eloChange: changes.playerEloChange,
    })

    return {
      updatedPlayer,
      eloChange: changes.playerEloChange,
      tierChanged,
      tierChangeDirection,
      oldTier,
      newTier,
    }
  }

  /**
   * Calculate win rate
   */
  calculateWinRate(playerData) {
    const totalMatches = (playerData.wins || 0) + (playerData.losses || 0)
    if (totalMatches === 0) return 0
    return Math.round(((playerData.wins || 0) / totalMatches) * 100)
  }

  /**
   * Get player statistics summary
   */
  getPlayerStats(playerData) {
    const tier = this.getTierFromElo(playerData.elo)
    const winRate = this.calculateWinRate(playerData)
    const tierProgress = this.getTierProgress(playerData.elo)

    return {
      userId: playerData.userId,
      username: playerData.username,
      avatar: playerData.avatar,
      elo: playerData.elo,
      tier: tier.name,
      tierKey: tier.key,
      tierColor: tier.color,
      tierProgress,
      totalMatches: playerData.totalMatches || 0,
      wins: playerData.wins || 0,
      losses: playerData.losses || 0,
      winRate,
      streak: playerData.streak || 0,
      maxStreak: playerData.maxStreak || 0,
      joinedDate: playerData.joinedDate || new Date().toISOString(),
      lastMatchDate: playerData.lastMatchDate,
    }
  }

  /**
   * Create new player with initial rating
   */
  createNewPlayer(userId, username, avatar) {
    return {
      userId,
      username,
      avatar,
      elo: this.DEFAULT_ELO,
      tier: 'BRONZE',
      totalMatches: 0,
      wins: 0,
      losses: 0,
      streak: 0,
      maxStreak: 0,
      joinedDate: new Date().toISOString(),
      lastMatchDate: null,
    }
  }

  /**
   * Update win streak
   */
  updateWinStreak(playerData, won) {
    let newStreak = won ? (playerData.streak || 0) + 1 : 0
    let maxStreak = playerData.maxStreak || 0

    if (newStreak > maxStreak) {
      maxStreak = newStreak
    }

    return { streak: newStreak, maxStreak }
  }

  /**
   * Check if player is ranked (has played enough matches)
   */
  isRanked(playerData, minMatches = 10) {
    return (playerData.totalMatches || 0) >= minMatches
  }

  /**
   * Get badge/achievement based on rating and achievements
   */
  getAchievements(playerData) {
    const achievements = []

    // Tier-based achievements
    const tier = this.getTierFromElo(playerData.elo).key
    achievements.push({
      id: `tier_${tier}`,
      name: `${tier} Tier`,
      icon: '🏆',
      description: `Reached ${tier} tier`,
    })

    // Match-based achievements
    if ((playerData.totalMatches || 0) >= 100) {
      achievements.push({
        id: 'matches_100',
        name: 'Centurion',
        icon: '💯',
        description: '100 matches played',
      })
    }

    if ((playerData.maxStreak || 0) >= 10) {
      achievements.push({
        id: 'streak_10',
        name: 'On Fire',
        icon: '🔥',
        description: '10 win streak',
      })
    }

    // Win rate achievements
    const winRate = this.calculateWinRate(playerData)
    if (winRate >= 60 && (playerData.totalMatches || 0) >= 20) {
      achievements.push({
        id: 'winrate_60',
        name: 'Dominant',
        icon: '👑',
        description: '60%+ win rate',
      })
    }

    if (playerData.elo >= 2000) {
      achievements.push({
        id: 'master_rank',
        name: 'Master Rank',
        icon: '✨',
        description: 'Reached Master rank',
      })
    }

    return achievements
  }

  /**
   * Compare two players for matchmaking compatibility
   */
  comparePlayersForMatch(player1, player2) {
    const eloDiff = Math.abs(player1.elo - player2.elo)
    const compatibility = Math.max(0, 100 - (eloDiff / 50) * 10)

    return {
      eloDiff,
      compatibility: Math.round(compatibility),
      fairMatch: eloDiff <= 150,
    }
  }

  /**
   * Get all tier information
   */
  getAllTiers() {
    return Object.entries(this.TIERS).map(([key, tier]) => ({
      key,
      ...tier,
    }))
  }

  /**
   * Get tier by key
   */
  getTierByKey(tierKey) {
    return { key: tierKey, ...this.TIERS[tierKey] }
  }
}

export default RankingService
