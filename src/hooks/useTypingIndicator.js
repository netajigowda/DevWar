import { useState, useCallback, useEffect } from 'react'
import { useSocket } from '../contexts/SocketContext'
import { SocketEvents } from '../constants/socketEvents'

/**
 * Typing Indicator Hook
 * 
 * Handles real-time typing indicators for collaborative coding
 * Shows when opponent is typing with debouncing
 */
export function useTypingIndicator(roomId) {
  const { socket, emit, isConnected } = useSocket()
  const [opponentTyping, setOpponentTyping] = useState(false)
  const [typingTimeout, setTypingTimeout] = useState(null)

  /**
   * Start typing indicator
   */
  const startTyping = useCallback(() => {
    if (!isConnected || !roomId) return
    
    emit(SocketEvents.TYPING.START, { roomId })
  }, [isConnected, roomId, emit])

  /**
   * Stop typing indicator
   */
  const stopTyping = useCallback(() => {
    if (!isConnected || !roomId) return
    
    emit(SocketEvents.TYPING.STOP, { roomId })
  }, [isConnected, roomId, emit])

  /**
   * Debounced typing handler
   * Automatically stops typing after inactivity
   */
  const handleTyping = useCallback(() => {
    startTyping()
    
    // Clear existing timeout
    if (typingTimeout) {
      clearTimeout(typingTimeout)
    }
    
    // Set new timeout to stop typing after 2 seconds of inactivity
    const timeout = setTimeout(() => {
      stopTyping()
    }, 2000)
    
    setTypingTimeout(timeout)
  }, [startTyping, stopTyping, typingTimeout])

  /**
   * Listen for opponent typing status
   */
  useEffect(() => {
    if (!socket || !roomId) return

    const handleTypingStart = (data) => {
      if (data.socketId !== socket.id) {
        setOpponentTyping(true)
      }
    }

    const handleTypingStop = (data) => {
      if (data.socketId !== socket.id) {
        setOpponentTyping(false)
      }
    }

    const handleTypingStatus = (data) => {
      if (data.socketId !== socket.id) {
        setOpponentTyping(data.isTyping)
      }
    }

    socket.on(SocketEvents.TYPING.START, handleTypingStart)
    socket.on(SocketEvents.TYPING.STOP, handleTypingStop)
    socket.on(SocketEvents.TYPING.STATUS, handleTypingStatus)

    return () => {
      socket.off(SocketEvents.TYPING.START, handleTypingStart)
      socket.off(SocketEvents.TYPING.STOP, handleTypingStop)
      socket.off(SocketEvents.TYPING.STATUS, handleTypingStatus)
      
      // Cleanup timeout on unmount
      if (typingTimeout) {
        clearTimeout(typingTimeout)
      }
    }
  }, [socket, roomId, typingTimeout])

  /**
   * Stop typing when leaving room
   */
  useEffect(() => {
    return () => {
      stopTyping()
    }
  }, [stopTyping])

  return {
    opponentTyping,
    startTyping,
    stopTyping,
    handleTyping,
  }
}

export default useTypingIndicator
