import { Logger } from '../utils/logger'
import { v4 as uuidv4 } from 'uuid'

/**
 * Room Manager Service
 * 
 * Manages battle rooms, user memberships, and room state
 * Provides scalable room operations with memory-efficient storage
 */

class RoomManager {
  constructor() {
    this.rooms = new Map() // roomId -> Room
    this.userRooms = new Map() // socketId -> Set of roomIds
    this.logger = new Logger('RoomManager')
  }

  /**
   * Create a new battle room
   */
  createRoom(config = {}) {
    const roomId = config.roomId || `room-${uuidv4()}`
    
    const room = {
      id: roomId,
      name: config.name || `Battle Arena ${roomId.slice(-6)}`,
      createdAt: Date.now(),
      status: 'waiting', // waiting, active, completed
      maxPlayers: config.maxPlayers || 2,
      players: new Map(), // socketId -> Player
      challenge: config.challenge || null,
      timeLimit: config.timeLimit || 120, // seconds
      timerStarted: null,
      timerEnd: null,
      metadata: config.metadata || {},
    }

    this.rooms.set(roomId, room)
    this.logger.info(`Room created: ${roomId}`, { name: room.name })
    
    return room
  }

  /**
   * Get room by ID
   */
  getRoom(roomId) {
    return this.rooms.get(roomId)
  }

  /**
   * Get all rooms
   */
  getAllRooms() {
    return Array.from(this.rooms.values())
  }

  /**
   * Add user to room
   */
  addUserToRoom(roomId, socketId, userData = {}) {
    const room = this.rooms.get(roomId)
    if (!room) {
      this.logger.warn(`Cannot add user to non-existent room: ${roomId}`)
      return null
    }

    if (room.players.size >= room.maxPlayers) {
      this.logger.warn(`Room ${roomId} is full`)
      return null
    }

    const player = {
      socketId,
      userId: userData.userId || null,
      username: userData.username || 'Anonymous',
      avatar: userData.avatar || null,
      elo: userData.elo || 1000,
      joinedAt: Date.now(),
      isReady: false,
      code: '',
      language: 'javascript',
      testCasesPassed: 0,
      hasSubmitted: false,
      isTyping: false,
    }

    room.players.set(socketId, player)

    // Track user's room memberships
    if (!this.userRooms.has(socketId)) {
      this.userRooms.set(socketId, new Set())
    }
    this.userRooms.get(socketId).add(roomId)

    this.logger.info(`User ${socketId} joined room ${roomId}`)
    
    // Update room status if full
    if (room.players.size === room.maxPlayers) {
      room.status = 'ready'
    }

    return player
  }

  /**
   * Remove user from room
   */
  removeUserFromRoom(roomId, socketId) {
    const room = this.rooms.get(roomId)
    if (!room) return false

    const removed = room.players.delete(socketId)
    
    if (removed) {
      // Remove from user's room memberships
      const userRoomSet = this.userRooms.get(socketId)
      if (userRoomSet) {
        userRoomSet.delete(roomId)
        if (userRoomSet.size === 0) {
          this.userRooms.delete(socketId)
        }
      }

      this.logger.info(`User ${socketId} left room ${roomId}`)

      // Update room status
      if (room.players.size === 0) {
        // Clean up empty rooms after 5 minutes
        setTimeout(() => {
          const currentRoom = this.rooms.get(roomId)
          if (currentRoom && currentRoom.players.size === 0) {
            this.deleteRoom(roomId)
          }
        }, 5 * 60 * 1000)
      } else if (room.status === 'active') {
        room.status = 'interrupted'
      }
    }

    return removed
  }

  /**
   * Delete room
   */
  deleteRoom(roomId) {
    const room = this.rooms.get(roomId)
    if (!room) return false

    // Remove all users from the room
    room.players.forEach((player, socketId) => {
      this.removeUserFromRoom(roomId, socketId)
    })

    this.rooms.delete(roomId)
    this.logger.info(`Room deleted: ${roomId}`)
    
    return true
  }

  /**
   * Update room state
   */
  updateRoom(roomId, updates) {
    const room = this.rooms.get(roomId)
    if (!room) return null

    Object.assign(room, updates)
    this.logger.debug(`Room updated: ${roomId}`, updates)
    
    return room
  }

  /**
   * Update player state
   */
  updatePlayer(roomId, socketId, updates) {
    const room = this.rooms.get(roomId)
    if (!room) return null

    const player = room.players.get(socketId)
    if (!player) return null

    Object.assign(player, updates)
    this.logger.debug(`Player updated: ${socketId} in room ${roomId}`, updates)
    
    return player
  }

  /**
   * Get player in room
   */
  getPlayer(roomId, socketId) {
    const room = this.rooms.get(roomId)
    if (!room) return null
    return room.players.get(socketId)
  }

  /**
   * Get all players in room
   */
  getPlayers(roomId) {
    const room = this.rooms.get(roomId)
    if (!room) return []
    return Array.from(room.players.values())
  }

  /**
   * Get opponent player (for 1v1 battles)
   */
  getOpponent(roomId, socketId) {
    const room = this.rooms.get(roomId)
    if (!room) return null

    for (const [id, player] of room.players) {
      if (id !== socketId) return player
    }
    return null
  }

  /**
   * Get rooms user is in
   */
  getUserRooms(socketId) {
    const roomIds = this.userRooms.get(socketId)
    if (!roomIds) return []
    return Array.from(roomIds).map(id => this.rooms.get(id)).filter(Boolean)
  }

  /**
   * Get room statistics
   */
  getStats() {
    return {
      totalRooms: this.rooms.size,
      activeRooms: Array.from(this.rooms.values()).filter(r => r.status === 'active').length,
      totalPlayers: Array.from(this.rooms.values()).reduce((sum, room) => sum + room.players.size, 0),
      waitingRooms: Array.from(this.rooms.values()).filter(r => r.status === 'waiting').length,
    }
  }
}

export default RoomManager
