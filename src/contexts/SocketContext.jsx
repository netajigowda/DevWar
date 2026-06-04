import { createContext, useContext, useEffect, useState } from 'react'
import { io } from 'socket.io-client'
import { SocketEvents } from '../constants/socketEvents'

const SocketContext = createContext(null)

/**
 * Socket.IO Provider for DevBattle
 * 
 * Provides a centralized Socket.IO connection with:
 * - Automatic reconnection handling
 * - Authentication management
 * - Connection state tracking
 * - Event emission helpers
 */
export function SocketProvider({ children, userId, token }) {
  const [socket, setSocket] = useState(null)
  const [isConnected, setIsConnected] = useState(false)
  const [isReconnecting, setIsReconnecting] = useState(false)
  const [connectionError, setConnectionError] = useState(null)

  useEffect(() => {
    if (!userId || !token) return

    // Initialize socket connection
    const socketInstance = io(import.meta.env.VITE_SOCKET_URL || 'http://localhost:3001', {
      auth: {
        token,
        userId,
      },
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionAttempts: 10,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      timeout: 10000,
    })

    // Connection established
    socketInstance.on(SocketEvents.CONNECTION.CONNECT, () => {
      setIsConnected(true)
      setIsReconnecting(false)
      setConnectionError(null)
      console.log('Socket connected:', socketInstance.id)
    })

    // Disconnection
    socketInstance.on(SocketEvents.CONNECTION.DISCONNECT, (reason) => {
      setIsConnected(false)
      console.log('Socket disconnected:', reason)
      
      if (reason === 'io server disconnect') {
        // Server disconnected the client, need to reconnect manually
        socketInstance.connect()
      }
    })

    // Reconnection attempt
    socketInstance.on(SocketEvents.IO_RECONNECT_ATTEMPT, (attemptNumber) => {
      setIsReconnecting(true)
      console.log('Reconnection attempt:', attemptNumber)
    })

    // Reconnection successful
    socketInstance.on(SocketEvents.IO_RECONNECT, (attemptNumber) => {
      setIsConnected(true)
      setIsReconnecting(false)
      setConnectionError(null)
      console.log('Reconnected after', attemptNumber, 'attempts')
    })

    // Reconnection failed
    socketInstance.on(SocketEvents.IO_RECONNECT_FAILED, () => {
      setIsReconnecting(false)
      setConnectionError('Failed to reconnect to server')
      console.error('Reconnection failed')
    })

    // Socket error
    socketInstance.on(SocketEvents.CONNECTION.ERROR, (error) => {
      setConnectionError(error.message)
      console.error('Socket error:', error)
    })

    setSocket(socketInstance)

    // Cleanup on unmount
    return () => {
      socketInstance.disconnect()
      setIsConnected(false)
      setIsReconnecting(false)
      setConnectionError(null)
    }
  }, [userId, token])

  // Emit event helper
  const emit = (event, data, callback) => {
    if (!socket || !isConnected) {
      console.warn('Cannot emit event: socket not connected')
      return
    }
    socket.emit(event, data, callback)
  }

  // Join room helper
  const joinRoom = (roomId) => {
    if (!socket || !isConnected) return
    socket.emit(SocketEvents.ROOM.JOIN, { roomId })
  }

  // Leave room helper
  const leaveRoom = (roomId) => {
    if (!socket || !isConnected) return
    socket.emit(SocketEvents.ROOM.LEAVE, { roomId })
  }

  const value = {
    socket,
    isConnected,
    isReconnecting,
    connectionError,
    emit,
    joinRoom,
    leaveRoom,
  }

  return <SocketContext.Provider value={value}>{children}</SocketContext.Provider>
}

/**
 * Custom hook to use socket context
 */
export function useSocket() {
  const context = useContext(SocketContext)
  if (!context) {
    throw new Error('useSocket must be used within a SocketProvider')
  }
  return context
}

export default SocketContext
