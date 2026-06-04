import { useState, useCallback, useEffect } from 'react'
import { useSocket } from '../contexts/SocketContext'
import { SocketEvents } from '../constants/socketEvents'

/**
 * Timer Synchronization Hook
 * 
 * Handles real-time timer synchronization for battles
 * Provides synchronized countdown across all clients
 */
export function useTimerSync(roomId) {
  const { socket, emit, isConnected } = useSocket()
  const [timeRemaining, setTimeRemaining] = useState(null)
  const [timerStatus, setTimerStatus] = useState('idle') // idle, running, paused, ended
  const [timerStartedAt, setTimerStartedAt] = useState(null)
  const [timerEndsAt, setTimerEndsAt] = useState(null)

  /**
   * Start timer
   */
  const startTimer = useCallback((duration) => {
    if (!isConnected || !roomId) return
    
    emit(SocketEvents.TIMER.START, { roomId, duration })
  }, [isConnected, roomId, emit])

  /**
   * Pause timer
   */
  const pauseTimer = useCallback(() => {
    if (!isConnected || !roomId) return
    
    emit(SocketEvents.TIMER.PAUSE, { roomId })
  }, [isConnected, roomId, emit])

  /**
   * Resume timer
   */
  const resumeTimer = useCallback(() => {
    if (!isConnected || !roomId) return
    
    emit(SocketEvents.TIMER.RESUME, { roomId })
  }, [isConnected, roomId, emit])

  /**
   * Request timer sync
   */
  const syncTimer = useCallback(() => {
    if (!isConnected || !roomId) return
    
    emit(SocketEvents.TIMER.SYNC, { roomId })
  }, [isConnected, roomId, emit])

  /**
   * Listen for timer events
   */
  useEffect(() => {
    if (!socket || !roomId) return

    const handleTimerStart = (data) => {
      setTimeRemaining(data.duration)
      setTimerStatus('running')
      setTimerStartedAt(data.startedAt)
      setTimerEndsAt(data.endsAt)
    }

    const handleTimerTick = (data) => {
      setTimeRemaining(data.remaining)
    }

    const handleTimerPause = (data) => {
      setTimerStatus('paused')
      setTimeRemaining(data.remaining)
    }

    const handleTimerResume = (data) => {
      setTimerStatus('running')
      setTimeRemaining(data.remaining)
    }

    const handleTimerEnd = (data) => {
      setTimerStatus('ended')
      setTimeRemaining(0)
    }

    const handleTimerSync = (data) => {
      setTimeRemaining(data.remaining)
      setTimerStatus(data.status)
      setTimerStartedAt(data.startedAt)
      setTimerEndsAt(data.endsAt)
    }

    socket.on(SocketEvents.TIMER.START, handleTimerStart)
    socket.on(SocketEvents.TIMER.TICK, handleTimerTick)
    socket.on(SocketEvents.TIMER.PAUSE, handleTimerPause)
    socket.on(SocketEvents.TIMER.RESUME, handleTimerResume)
    socket.on(SocketEvents.TIMER.END, handleTimerEnd)
    socket.on(SocketEvents.TIMER.SYNC, handleTimerSync)

    return () => {
      socket.off(SocketEvents.TIMER.START, handleTimerStart)
      socket.off(SocketEvents.TIMER.TICK, handleTimerTick)
      socket.off(SocketEvents.TIMER.PAUSE, handleTimerPause)
      socket.off(SocketEvents.TIMER.RESUME, handleTimerResume)
      socket.off(SocketEvents.TIMER.END, handleTimerEnd)
      socket.off(SocketEvents.TIMER.SYNC, handleTimerSync)
    }
  }, [socket, roomId])

  /**
   * Format time remaining as MM:SS
   */
  const formattedTime = timeRemaining !== null 
    ? `${Math.floor(timeRemaining / 60).toString().padStart(2, '0')}:${(timeRemaining % 60).toString().padStart(2, '0')}`
    : '--:--'

  /**
   * Calculate progress percentage
   */
  const progress = timeRemaining !== null && timerStartedAt && timerEndsAt
    ? ((timerEndsAt - timerStartedAt - (Date.now() - timerStartedAt)) / (timerEndsAt - timerStartedAt)) * 100
    : 0

  return {
    timeRemaining,
    timerStatus,
    timerStartedAt,
    timerEndsAt,
    formattedTime,
    progress,
    startTimer,
    pauseTimer,
    resumeTimer,
    syncTimer,
    isRunning: timerStatus === 'running',
    isPaused: timerStatus === 'paused',
    isEnded: timerStatus === 'ended',
  }
}

export default useTimerSync
