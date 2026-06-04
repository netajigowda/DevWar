import { useState, useCallback, useEffect } from 'react'
import { useSocket } from './useSocket'
import { SocketEvents } from '@/lib/socket/socketEvents'

/**
 * Typing Indicator Hook
 * 
 * Handles typing indicator synchronization
 * Provides opponent typing status
 */

export function useTyping(roomId) {
  const { on, emit, isConnected } = useSocket()
  const [opponentTyping, setOpponentTyping] = useState(false)
  const [isTyping, setIsTyping] = useState(false)
  const typingTimeoutRef = useRef(null)

  useEffect(() => {
    if (!isConnected || !roomId) return

    // Listen for typing status updates
    const unsubscribeTypingStatus = on(SocketEvents.TYPING.STATUS, (data) => {
      if (data.socketId !== 'self') {
        setOpponentTyping(data.isTyping)
      }
    })

    return () => {
      unsubscribeTypingStatus()
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current)
      }
    }
  }, [isConnected, roomId, on])

  /**
   * Start typing indicator
   */
  const startTyping = useCallback(() => {
    if (!roomId) return
    
    setIsTyping(true)
    emit(SocketEvents.TYPING.START, { roomId })

    // Auto-stop after 3 seconds of inactivity
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current)
    }

    typingTimeoutRef.current = setTimeout(() => {
      stopTyping()
    }, 3000)
  }, [emit, roomId])

  /**
   * Stop typing indicator
   */
  const stopTyping = useCallback(() => {
    if (!roomId) return
    
    setIsTyping(false)
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current)
    }
    emit(SocketEvents.TYPING.STOP, { roomId })
  }, [emit, roomId])

  /**
   * Reset typing state
   */
  const resetTyping = useCallback(() => {
    setIsTyping(false)
    setOpponentTyping(false)
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current)
    }
  }, [])

  return {
    opponentTyping,
    isTyping,
    startTyping,
    stopTyping,
    resetTyping,
  }
}

export default useTyping
