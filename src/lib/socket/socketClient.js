import { io } from 'socket.io-client'
import { useAuth } from '@/features/auth/hooks'

/**
 * Socket.IO Client Setup
 * 
 * Singleton socket client instance with automatic reconnection
 * and authentication handling
 */

class SocketClient {
  constructor() {
    this.socket = null
    this.isConnected = false
    this.reconnectAttempts = 0
    this.maxReconnectAttempts = 5
    this.listeners = new Map() // event -> Set of callbacks
  }

  /**
   * Initialize socket connection
   */
  connect() {
    if (this.socket?.connected) {
      console.log('[Socket] Already connected')
      return this.socket
    }

    const socketUrl = import.meta.env.VITE_SOCKET_URL || 'http://localhost:3001'
    
    this.socket = io(socketUrl, {
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionAttempts: this.maxReconnectAttempts,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      timeout: 20000,
      autoConnect: true,
    })

    this.setupEventListeners()
    return this.socket
  }

  /**
   * Setup socket event listeners
   */
  setupEventListeners() {
    this.socket.on('connect', () => {
      this.isConnected = true
      this.reconnectAttempts = 0
      console.log('[Socket] Connected:', this.socket.id)
      this.emit('connection:status', { connected: true })
    })

    this.socket.on('disconnect', (reason) => {
      this.isConnected = false
      console.log('[Socket] Disconnected:', reason)
      this.emit('connection:status', { connected: false, reason })
    })

    this.socket.on('reconnect_attempt', (attemptNumber) => {
      this.reconnectAttempts = attemptNumber
      console.log('[Socket] Reconnection attempt:', attemptNumber)
      this.emit('connection:reconnecting', { attemptNumber })
    })

    this.socket.on('reconnect', (attemptNumber) => {
      this.isConnected = true
      console.log('[Socket] Reconnected after', attemptNumber, 'attempts')
      this.emit('connection:reconnected', { attemptNumber })
    })

    this.socket.on('reconnect_failed', () => {
      console.log('[Socket] Reconnection failed')
      this.emit('connection:failed', {})
    })

    this.socket.on('error', (error) => {
      console.error('[Socket] Error:', error)
      this.emit('connection:error', { error })
    })
  }

  /**
   * Authenticate socket connection
   */
  authenticate(token, userId) {
    if (!this.socket) {
      this.connect()
    }

    this.socket.auth = { token, userId }
    
    // Reconnect with auth if already connected
    if (this.socket.connected) {
      this.socket.disconnect()
      this.socket.connect()
    }
  }

  /**
   * Emit event to server
   */
  emit(event, data, callback) {
    if (!this.socket) {
      console.warn('[Socket] Not connected, cannot emit:', event)
      return false
    }

    this.socket.emit(event, data, (response) => {
      if (callback) callback(response)
    })
    return true
  }

  /**
   * Listen to server event
   */
  on(event, callback) {
    if (!this.socket) {
      console.warn('[Socket] Not initialized, cannot listen:', event)
      return () => {}
    }

    this.socket.on(event, callback)

    // Store listener for cleanup
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set())
    }
    this.listeners.get(event).add(callback)

    // Return unsubscribe function
    return () => {
      this.socket.off(event, callback)
      const listeners = this.listeners.get(event)
      if (listeners) {
        listeners.delete(callback)
      }
    }
  }

  /**
   * Remove event listener
   */
  off(event, callback) {
    if (!this.socket) return

    this.socket.off(event, callback)
    
    const listeners = this.listeners.get(event)
    if (listeners && callback) {
      listeners.delete(callback)
    }
  }

  /**
   * Remove all listeners for an event
   */
  removeAllListeners(event) {
    if (!this.socket) return

    this.socket.removeAllListeners(event)
    this.listeners.delete(event)
  }

  /**
   * Disconnect socket
   */
  disconnect() {
    if (this.socket) {
      this.socket.disconnect()
      this.socket = null
      this.isConnected = false
      this.listeners.clear()
      console.log('[Socket] Disconnected')
    }
  }

  /**
   * Get connection status
   */
  getStatus() {
    return {
      connected: this.isConnected,
      socketId: this.socket?.id || null,
      reconnectAttempts: this.reconnectAttempts,
    }
  }

  /**
   * Join a room
   */
  joinRoom(roomId) {
    if (!this.socket) return false
    this.socket.emit('room:join', { roomId })
    return true
  }

  /**
   * Leave a room
   */
  leaveRoom(roomId) {
    if (!this.socket) return false
    this.socket.emit('room:leave', { roomId })
    return true
  }
}

// Singleton instance
const socketClient = new SocketClient()

export default socketClient
