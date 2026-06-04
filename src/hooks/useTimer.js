import { useState, useCallback, useEffect } from 'react'
import { useSocket } from './useSocket'
import { SocketEvents } from '@/lib/socket/socketEvents'

/**
 * Timer Hook
 * 
 * Handles battle timer synchronization
 * Provides real-time timer state and controls
 */

export function useTimer(roomId) {
  const { on, emit, isConnected } = useSocket()
  const [timeLeft, setTimeLeft] = useState(0)
  const [totalTime, setTotalTime] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [timerEnded, setTimerEnded] = useState(false)

  useEffect(() => {
    if (!isConnected || !roomId) return

    // Listen for timer start
    const unsubscribeStart = on(SocketEvents.TIMER.START, (data) => {
      setTotalTime(data.duration)
      setTimeLeft(data.duration)
      setIsPaused(false)
      setTimerEnded(false)
    })

    // Listen for timer ticks
    const unsubscribeTick = on(SocketEvents.TIMER.TICK, (data) => {
      setTimeLeft(data.remaining)
      if (data.remaining <= 0) {
        setTimerEnded(true)
      }
    })

    // Listen for timer pause
    const unsubscribePause = on(SocketEvents.TIMER.PAUSE, (data) => {
      setIsPaused(true)
      setTimeLeft(data.remaining)
    })

    // Listen for timer resume
    const unsubscribeResume = on(SocketEvents.TIMER.RESUME, (data) => {
      setIsPaused(false)
    })

    // Listen for timer end
    const unsubscribeEnd = on(SocketEvents.TIMER.END, () => {
      setTimeLeft(0)
      setTimerEnded(true)
      setIsPaused(false)
    })

    // Listen for timer sync
    const unsubscribeSync = on(SocketEvents.TIMER.SYNC, (data) => {
      setTimeLeft(data.remaining)
      setTotalTime(data.total)
      setIsPaused(data.paused)
    })

    return () => {
      unsubscribeStart()
      unsubscribeTick()
      unsubscribePause()
      unsubscribeResume()
      unsubscribeEnd()
      unsubscribeSync()
    }
  }, [isConnected, roomId, on])

  /**
   * Start timer
   */
  const startTimer = useCallback((duration) => {
    if (!roomId) return
    emit(SocketEvents.TIMER.START, { roomId, duration })
  }, [emit, roomId])

  /**
   * Pause timer
   */
  const pauseTimer = useCallback(() => {
    if (!roomId) return
    emit(SocketEvents.TIMER.PAUSE, { roomId })
  }, [emit, roomId])

  /**
   * Resume timer
   */
  const resumeTimer = useCallback(() => {
    if (!roomId) return
    emit(SocketEvents.TIMER.RESUME, { roomId })
  }, [emit, roomId])

  /**
   * Request timer sync
   */
  const syncTimer = useCallback(() => {
    if (!roomId) return
    emit(SocketEvents.TIMER.SYNC, { roomId })
  }, [emit, roomId])

  /**
   * Get timer state
   */
  const getTimerState = useCallback(() => {
    if (!roomId) return
    emit(SocketEvents.TIMER.STATE, { roomId }, (response) => {
      if (response.success) {
        setTimeLeft(response.state.remaining)
        setTotalTime(response.state.total)
        setIsPaused(response.state.paused)
      }
    })
  }, [emit, roomId])

  /**
   * Reset timer state
   */
  const resetTimer = useCallback(() => {
    setTimeLeft(0)
    setTotalTime(0)
    setIsPaused(false)
    setTimerEnded(false)
  }, [])

  return {
    timeLeft,
    totalTime,
    isPaused,
    timerEnded,
    startTimer,
    pauseTimer,
    resumeTimer,
    syncTimer,
    getTimerState,
    resetTimer,
  }
}

export default useTimer
