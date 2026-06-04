import { Logger } from '../utils/logger'

/**
 * Room Event Handlers
 * 
 * Handles room-related socket events:
 * - Room creation
 * - Room joining/leaving
 * - Room info requests
 */

export function registerRoomHandlers(io, socket) {
  const logger = new Logger('RoomHandlers')
  const roomManager = socket.data.roomManager

  /**
   * Create a new room
   */
  socket.on('room:create', (config, callback) => {
    try {
      const room = roomManager.createRoom(config)
      
      // Auto-join the creator
      socket.join(room.id)
      roomManager.addUserToRoom(room.id, socket.id, {
        userId: socket.data.userId,
        username: config.username || 'Host',
        avatar: config.avatar,
        elo: config.elo || 1000,
      })

      callback?.({ success: true, room })
      logger.info(`Room created: ${room.id} by ${socket.data.userId}`)
    } catch (error) {
      logger.error('Room creation error:', error)
      callback?.({ success: false, error: error.message })
    }
  })

  /**
   * Join an existing room
   */
  socket.on('room:join', ({ roomId, userData }, callback) => {
    try {
      const room = roomManager.getRoom(roomId)
      
      if (!room) {
        callback?.({ success: false, error: 'Room not found' })
        return
      }

      if (room.players.size >= room.maxPlayers) {
        callback?.({ success: false, error: 'Room is full' })
        return
      }

      socket.join(roomId)
      const player = roomManager.addUserToRoom(roomId, socket.id, {
        userId: socket.data.userId,
        username: userData?.username || 'Player',
        avatar: userData?.avatar,
        elo: userData?.elo || 1000,
      })

      // Notify other players in the room
      socket.to(roomId).emit('room:update', {
        type: 'player_joined',
        player,
      })

      callback?.({ success: true, room, player })
      logger.info(`User ${socket.data.userId} joined room ${roomId}`)
    } catch (error) {
      logger.error('Room join error:', error)
      callback?.({ success: false, error: error.message })
    }
  })

  /**
   * Leave a room
   */
  socket.on('room:leave', ({ roomId }, callback) => {
    try {
      const room = roomManager.getRoom(roomId)
      
      if (!room) {
        callback?.({ success: false, error: 'Room not found' })
        return
      }

      socket.leave(roomId)
      roomManager.removeUserFromRoom(roomId, socket.id)

      // Notify other players
      socket.to(roomId).emit('room:update', {
        type: 'player_left',
        socketId: socket.id,
      })

      callback?.({ success: true })
      logger.info(`User ${socket.data.userId} left room ${roomId}`)
    } catch (error) {
      logger.error('Room leave error:', error)
      callback?.({ success: false, error: error.message })
    }
  })

  /**
   * Request room info
   */
  socket.on('room:info', ({ roomId }, callback) => {
    try {
      const room = roomManager.getRoom(roomId)
      
      if (!room) {
        callback?.({ success: false, error: 'Room not found' })
        return
      }

      const players = roomManager.getPlayers(roomId)
      
      callback?.({ 
        success: true, 
        room: {
          id: room.id,
          name: room.name,
          status: room.status,
          maxPlayers: room.maxPlayers,
          playerCount: players.length,
          players: players.map(p => ({
            username: p.username,
            avatar: p.avatar,
            elo: p.elo,
            isReady: p.isReady,
          })),
        },
      })
    } catch (error) {
      logger.error('Room info error:', error)
      callback?.({ success: false, error: error.message })
    }
  })
}
