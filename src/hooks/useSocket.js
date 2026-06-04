import { useEffect, useState, useCallback, useRef } from 'react'
import socketClient from '@/lib/socket/socketClient'

/**
 * Reusable Socket Hook
 * 
 * Provides socket connection management and event handling
 * with automatic cleanup on unmount
 */

export function useSocket() {
  const [isConnected, setIsConnected] = useState(false)
  const [socketId, setSocketId] = useState(null)
  const [reconnectAttempts, setReconnectAttempts] = useState(0)
  const listenersRef = useRef(new Map())

  useEffect(() => {
    // Connect to socket
    const socket = socketClient.connect()

    // Listen to connection status changes
    const unsubscribeStatus = socketClient.on('connection:status', ({ connected, reason }) => {
      setIsConnected(connected)
      setSocketId(socketClient.socket?.id || null)
    })

    const unsubscribeReconnecting = socketClient.on('connection:reconnecting', ({ attemptNumber }) => {
      setReconnectAttempts(attemptNumber)
    })

    const unsubscribeReconnected = socketClient.on('connection:reconnected', ({ attemptNumber }) => {
      setReconnectAttempts(0)
    })

    const unsubscribeFailed = socketClient.on('connection:failed', () => {
      setReconnectAttempts(socketClient.maxReconnectAttempts)
    })

    // Cleanup on unmount
    return () => {
      unsubscribeStatus()
      unsubscribeReconnecting()
      unsubscribeReconnected()
      unsubscribeFailed()
      
      // Remove all registered listeners
      listenersRef.current.forEach((unsubscribe, event) => {
        unsubscribe()
      })
      listenersRef.current.clear()
    }
  }, [])

  /**
   * Emit event to server
   */
  const emit = useCallback((event, data, callback) => {
    return socketClient.emit(event, data, callback)
  }, [])

  /**
   * Listen to server event
   */
  const on = useCallback((event, callback) => {
    const unsubscribe = socketClient.on(event, callback)
    
    // Store unsubscribe function for cleanup
    if (!listenersRef.current.has(event)) {
      listenersRef.current.set(event, new Set())
    }
    listenersRef.current.get(event).add(unsubscribe)

    return unsubscribe
  }, [])

  /**
   * Remove event listener
   */
  const off = useCallback((event, callback) => {
    socketClient.off(event, callback)
    
    const listeners = listenersRef.current.get(event)
    if (listeners) {
      listeners.forEach(unsubscribe => {
        if (unsubscribe) unsubscribe()
      })
      listenersRef.current.delete(event)
    }
  }, [])

  /**
   * Authenticate socket
   */
  const authenticate = useCallback((token, userId) => {
    socketClient.authenticate(token, userId)
  }, [])

  /**
   * Disconnect socket
   */
  const disconnect = useCallback(() => {
    socketClient.disconnect()
    setIsConnected(false)
    setSocketId(null)
  }, [])

  /**
   * Join room
   */
  const joinRoom = useCallback((roomId) => {
    return socketClient.joinRoom(roomId)
  }, [])

  /**
   * Leave room
   */
  const leaveRoom = useCallback((roomId) => {
    return socketClient.leaveRoom(roomId)
  }, [])

  return {
    isConnected,
    socketId,
    reconnectAttempts,
    emit,
    on,
    off,
    authenticate,
    disconnect,
    joinRoom,
    leaveRoom,
  }
}

export default useSocket
