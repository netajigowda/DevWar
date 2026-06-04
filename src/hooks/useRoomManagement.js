import { useState, useCallback, useEffect } from 'react'
import { useSocket } from '../contexts/SocketContext'
import { SocketEvents } from '../constants/socketEvents'

/**
 * Room Management Hook
 * 
 * Provides room creation, joining, leaving, and state management
 * Handles real-time room updates and player changes
 * 
 * @returns {Object} Room management utilities and state
 */
export function useRoomManagement() {
  const { socket, isConnected, emit } = useSocket()
  const [currentRoom, setCurrentRoom] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const [players, setPlayers] = useState([])

  /**
   * Create a new room
   */
  const createRoom = useCallback(async (config) => {
    if (!isConnected) {
      setError('Socket not connected')
      return null
    }

    setIsLoading(true)
    setError(null)

    return new Promise((resolve) => {
      emit(SocketEvents.ROOM.CREATE, config, (response) => {
        setIsLoading(false)
        
        if (response.success) {
          setCurrentRoom(response.room)
          setPlayers(response.room.players || [])
          resolve(response.room)
        } else {
          setError(response.error || 'Failed to create room')
          resolve(null)
        }
      })
    })
  }, [isConnected, emit])

  /**
   * Join an existing room
   */
  const joinRoom = useCallback(async (roomId, userData) => {
    if (!isConnected) {
      setError('Socket not connected')
      return null
    }

    setIsLoading(true)
    setError(null)

    return new Promise((resolve) => {
      emit(SocketEvents.ROOM.JOIN, { roomId, userData }, (response) => {
        setIsLoading(false)
        
        if (response.success) {
          setCurrentRoom(response.room)
          setPlayers(response.room.players || [])
          resolve(response.room)
        } else {
          setError(response.error || 'Failed to join room')
          resolve(null)
        }
      })
    })
  }, [isConnected, emit])

  /**
   * Leave current room
   */
  const leaveRoom = useCallback(async (roomId) => {
    if (!isConnected) {
      setError('Socket not connected')
      return false
    }

    setIsLoading(true)
    setError(null)

    return new Promise((resolve) => {
      emit(SocketEvents.ROOM.LEAVE, { roomId }, (response) => {
        setIsLoading(false)
        
        if (response.success) {
          setCurrentRoom(null)
          setPlayers([])
          resolve(true)
        } else {
          setError(response.error || 'Failed to leave room')
          resolve(false)
        }
      })
    })
  }, [isConnected, emit])

  /**
   * Get room information
   */
  const getRoomInfo = useCallback(async (roomId) => {
    if (!isConnected) {
      setError('Socket not connected')
      return null
    }

    setIsLoading(true)
    setError(null)

    return new Promise((resolve) => {
      emit(SocketEvents.ROOM.INFO, { roomId }, (response) => {
        setIsLoading(false)
        
        if (response.success) {
          resolve(response.room)
        } else {
          setError(response.error || 'Failed to get room info')
          resolve(null)
        }
      })
    })
  }, [isConnected, emit])

  /**
   * Listen for room updates
   */
  useEffect(() => {
    if (!socket) return

    const handleRoomUpdate = (data) => {
      if (data.type === 'player_joined') {
        setPlayers(prev => [...prev, data.player])
      } else if (data.type === 'player_left') {
        setPlayers(prev => prev.filter(p => p.socketId !== data.socketId))
      } else if (data.type === 'room_state') {
        setCurrentRoom(data.room)
        setPlayers(data.room.players || [])
      }
    }

    socket.on(SocketEvents.ROOM.UPDATE, handleRoomUpdate)

    return () => {
      socket.off(SocketEvents.ROOM.UPDATE, handleRoomUpdate)
    }
  }, [socket])

  /**
   * Leave room on unmount
   */
  useEffect(() => {
    return () => {
      if (currentRoom && socket) {
        emit(SocketEvents.ROOM.LEAVE, { roomId: currentRoom.id })
      }
    }
  }, [socket, currentRoom, emit])

  return {
    currentRoom,
    players,
    isLoading,
    error,
    createRoom,
    joinRoom,
    leaveRoom,
    getRoomInfo,
    isInRoom: !!currentRoom,
  }
}

export default useRoomManagement
