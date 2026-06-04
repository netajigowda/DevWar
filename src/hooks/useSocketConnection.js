import { useEffect, useState, useCallback, useRef } from 'react'
import { io } from 'socket.io-client'
import { SocketEvents } from '../constants/socketEvents'

/**
 * Socket.IO Connection Hook with Reconnection Handling
 * 
 * Provides a robust socket connection with:
 * - Automatic reconnection with exponential backoff
 * - Connection state tracking
 * - Authentication management
 * - Event listener management with cleanup
 * - Connection health monitoring
 * 
 * @param {Object} config - Connection configuration
 * @param {string} config.userId - User ID for authentication
 * @param {string} config.token - Auth token
 * @param {string} config.url - Socket server URL
 * @returns {Object} Socket connection utilities
 */
export function useSocketConnection({ userId, token, url } = {}) {
  const [socket, setSocket] = useState(null)
  const [isConnected, setIsConnected] = useState(false)
  const [isReconnecting, setIsReconnecting] = useState(false)
  const [reconnectAttempts, setReconnectAttempts] = useState(0)
  const [connectionError, setConnectionError] = useState(null)
  const [lastConnected, setLastConnected] = useState(null)
  
  // Refs to track mounted state and event listeners
  const isMounted = useRef(true)
  const eventListeners = useRef(new Map())

  // Initialize socket connection
  useEffect(() => {
    if (!userId || !token) {
      console.warn('useSocketConnection: userId and token are required')
      return
    }

    const socketUrl = url || import.meta.env.VITE_SOCKET_URL || 'http://localhost:3001'
    
    const socketInstance = io(socketUrl, {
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
      forceNew: false,
    })

    // Connection established
    socketInstance.on(SocketEvents.CONNECTION.CONNECT, () => {
      if (!isMounted.current) return
      setIsConnected(true)
      setIsReconnecting(false)
      setReconnectAttempts(0)
      setConnectionError(null)
      setLastConnected(new Date())
      console.log('Socket connected:', socketInstance.id)
    })

    // Disconnection
    socketInstance.on(SocketEvents.CONNECTION.DISCONNECT, (reason) => {
      if (!isMounted.current) return
      setIsConnected(false)
      console.log('Socket disconnected:', reason)
      
      if (reason === 'io server disconnect') {
        // Server disconnected the client, need to reconnect manually
        socketInstance.connect()
      }
    })

    // Reconnection attempt
    socketInstance.on('reconnect_attempt', (attemptNumber) => {
      if (!isMounted.current) return
      setIsReconnecting(true)
      setReconnectAttempts(attemptNumber)
      console.log('Reconnection attempt:', attemptNumber)
    })

    // Reconnection successful
    socketInstance.on('reconnect', (attemptNumber) => {
      if (!isMounted.current) return
      setIsConnected(true)
      setIsReconnecting(false)
      setReconnectAttempts(0)
      setConnectionError(null)
      setLastConnected(new Date())
      console.log('Reconnected after', attemptNumber, 'attempts')
    })

    // Reconnection failed
    socketInstance.on('reconnect_failed', () => {
      if (!isMounted.current) return
      setIsReconnecting(false)
      setConnectionError('Failed to reconnect to server')
      console.error('Reconnection failed')
    })

    // Socket error
    socketInstance.on(SocketEvents.CONNECTION.ERROR, (error) => {
      if (!isMounted.current) return
      setConnectionError(error.message)
      console.error('Socket error:', error)
    })

    setSocket(socketInstance)

    // Cleanup on unmount
    return () => {
      isMounted.current = false
      
      // Remove all event listeners
      eventListeners.current.forEach((listeners, event) => {
        listeners.forEach(listener => {
          socketInstance.off(event, listener)
        })
      })
      eventListeners.current.clear()
      
      socketInstance.disconnect()
      setIsConnected(false)
      setIsReconnecting(false)
      setConnectionError(null)
    }
  }, [userId, token, url])

  /**
   * Register event listener with automatic cleanup
   */
  const on = useCallback((event, callback) => {
    if (!socket) return () => {}

    socket.on(event, callback)
    
    // Track listener for cleanup
    if (!eventListeners.current.has(event)) {
      eventListeners.current.set(event, [])
    }
    eventListeners.current.get(event).push(callback)

    // Return cleanup function
    return () => {
      socket.off(event, callback)
      const listeners = eventListeners.current.get(event)
      if (listeners) {
        const index = listeners.indexOf(callback)
        if (index > -1) {
          listeners.splice(index, 1)
        }
        if (listeners.length === 0) {
          eventListeners.current.delete(event)
        }
      }
    }
  }, [socket])

  /**
   * Emit event with error handling
   */
  const emit = useCallback((event, data, callback) => {
    if (!socket || !isConnected) {
      console.warn('Cannot emit event: socket not connected')
      callback?.({ success: false, error: 'Socket not connected' })
      return
    }
    
    try {
      socket.emit(event, data, (response) => {
        callback?.(response)
      })
    } catch (error) {
      console.error('Emit error:', error)
      callback?.({ success: false, error: error.message })
    }
  }, [socket, isConnected])

  /**
   * Manually reconnect
   */
  const reconnect = useCallback(() => {
    if (socket) {
      socket.connect()
    }
  }, [socket])

  /**
   * Manually disconnect
   */
  const disconnect = useCallback(() => {
    if (socket) {
      socket.disconnect()
    }
  }, [socket])

  /**
   * Check connection health
   */
  const isHealthy = useCallback(() => {
    return isConnected && !isReconnecting && !connectionError
  }, [isConnected, isReconnecting, connectionError])

  return {
    socket,
    isConnected,
    isReconnecting,
    reconnectAttempts,
    connectionError,
    lastConnected,
    on,
    emit,
    reconnect,
    disconnect,
    isHealthy,
  }
}

export default useSocketConnection
