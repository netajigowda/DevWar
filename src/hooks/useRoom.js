import { useState, useCallback, useEffect } from 'react'
import { useSocket } from './useSocket'
import { SocketEvents } from '@/lib/socket/socketEvents'

/**
 * Room Management Hook
 * 
 * Handles room creation, joining, leaving, and updates
 * Provides real-time room state
 */

export function useRoom() {
  const { on, emit, isConnected } = useSocket()
  const [currentRoom, setCurrentRoom] = useState(null)
  const [roomInfo, setRoomInfo] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!isConnected) return

    // Listen for room updates
    const unsubscribeRoomUpdate = on(SocketEvents.ROOM.UPDATE, (data) => {
      if (currentRoom && data.roomId === currentRoom.id) {
        setRoomInfo(data)
      }
    })

    // Listen for player joined
    const unsubscribePlayerJoined = on(SocketEvents.ROOM.UPDATE, (data) => {
      if (data.type === 'player_joined' && currentRoom) {
        setRoomInfo(prev => ({
          ...prev,
          players: [...(prev?.players || []), data.player],
        }))
      }
    })

    // Listen for player left
    const unsubscribePlayerLeft = on(SocketEvents.ROOM.UPDATE, (data) => {
      if (data.type === 'player_left' && currentRoom) {
        setRoomInfo(prev => ({
          ...prev,
          players: prev?.players?.filter(p => p.socketId !== data.socketId) || [],
        }))
      }
    })

    return () => {
      unsubscribeRoomUpdate()
      unsubscribePlayerJoined()
      unsubscribePlayerLeft()
    }
  }, [isConnected, on, currentRoom])

  /**
   * Create a new room
   */
  const createRoom = useCallback((config) => {
    setError(null)
    emit(SocketEvents.ROOM.CREATE, config, (response) => {
      if (response.success) {
        setCurrentRoom(response.room)
        setRoomInfo(response.room)
      } else {
        setError(response.error || 'Failed to create room')
      }
    })
  }, [emit])

  /**
   * Join an existing room
   */
  const joinRoom = useCallback((roomId, userData) => {
    setError(null)
    emit(SocketEvents.ROOM.JOIN, { roomId, userData }, (response) => {
      if (response.success) {
        setCurrentRoom(response.room)
        setRoomInfo(response.room)
      } else {
        setError(response.error || 'Failed to join room')
      }
    })
  }, [emit])

  /**
   * Leave current room
   */
  const leaveRoom = useCallback(() => {
    if (!currentRoom) return

    emit(SocketEvents.ROOM.LEAVE, { roomId: currentRoom.id }, (response) => {
      if (response.success) {
        setCurrentRoom(null)
        setRoomInfo(null)
      } else {
        setError(response.error || 'Failed to leave room')
      }
    })
  }, [emit, currentRoom])

  /**
   * Request room info
   */
  const getRoomInfo = useCallback((roomId) => {
    emit(SocketEvents.ROOM.INFO, { roomId }, (response) => {
      if (response.success) {
        setRoomInfo(response.room)
      } else {
        setError(response.error || 'Failed to get room info')
      }
    })
  }, [emit])

  /**
   * Reset room state
   */
  const resetRoom = useCallback(() => {
    setCurrentRoom(null)
    setRoomInfo(null)
    setError(null)
  }, [])

  return {
    currentRoom,
    roomInfo,
    error,
    createRoom,
    joinRoom,
    leaveRoom,
    getRoomInfo,
    resetRoom,
  }
}

export default useRoom
