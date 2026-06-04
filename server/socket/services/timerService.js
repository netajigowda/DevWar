import { Logger } from '../utils/logger'

/**
 * Timer Synchronization Service
 * 
 * Handles battle timer synchronization across all clients
 * Ensures consistent timing for all participants
 */

class TimerService {
  constructor(io, roomManager) {
    this.io = io
    this.roomManager = roomManager
    this.logger = new Logger('TimerService')
    this.timers = new Map() // roomId -> { interval, endTime, duration }
  }

  /**
   * Start timer for a room
   */
  startTimer(roomId, duration) {
    const room = this.roomManager.getRoom(roomId)
    if (!room) {
      this.logger.warn(`Cannot start timer: room not found ${roomId}`)
      return false
    }

    // Clear existing timer if any
    this.stopTimer(roomId)

    const endTime = Date.now() + (duration * 1000)
    const interval = setInterval(() => {
      this.tickTimer(roomId)
    }, 1000)

    this.timers.set(roomId, {
      interval,
      endTime,
      duration,
      startedAt: Date.now(),
    })

    // Update room state
    this.roomManager.updateRoom(roomId, {
      timerStarted: Date.now(),
      timerEnd: endTime,
    })

    // Broadcast timer start to all clients
    this.io.to(roomId).emit('timer:start', {
      duration,
      endTime,
      startedAt: Date.now(),
    })

    this.logger.info(`Timer started for room ${roomId}`, { duration })
    return true
  }

  /**
   * Stop timer for a room
   */
  stopTimer(roomId) {
    const timer = this.timers.get(roomId)
    if (timer) {
      clearInterval(timer.interval)
      this.timers.delete(roomId)
      this.logger.info(`Timer stopped for room ${roomId}`)
      return true
    }
    return false
  }

  /**
   * Timer tick - broadcasts remaining time
   */
  tickTimer(roomId) {
    const timer = this.timers.get(roomId)
    if (!timer) return

    const now = Date.now()
    const remaining = Math.max(0, Math.ceil((timer.endTime - now) / 1000))

    // Broadcast tick to all clients
    this.io.to(roomId).emit('timer:tick', {
      remaining,
      total: timer.duration,
    })

    // Check if timer ended
    if (remaining <= 0) {
      this.endTimer(roomId)
    }
  }

  /**
   * End timer for a room
   */
  endTimer(roomId) {
    this.stopTimer(roomId)

    // Broadcast timer end
    this.io.to(roomId).emit('timer:end', {
      endedAt: Date.now(),
    })

    this.logger.info(`Timer ended for room ${roomId}`)
  }

  /**
   * Pause timer for a room
   */
  pauseTimer(roomId) {
    const timer = this.timers.get(roomId)
    if (!timer) return false

    clearInterval(timer.interval)

    const remaining = Math.max(0, timer.endTime - Date.now())

    this.timers.set(roomId, {
      ...timer,
      interval: null,
      pausedAt: Date.now(),
      remaining,
    })

    // Broadcast pause
    this.io.to(roomId).emit('timer:pause', {
      remaining,
    })

    this.logger.info(`Timer paused for room ${roomId}`)
    return true
  }

  /**
   * Resume timer for a room
   */
  resumeTimer(roomId) {
    const timer = this.timers.get(roomId)
    if (!timer || timer.interval) return false

    const newEndTime = Date.now() + (timer.remaining * 1000)
    const interval = setInterval(() => {
      this.tickTimer(roomId)
    }, 1000)

    this.timers.set(roomId, {
      ...timer,
      interval,
      endTime: newEndTime,
      pausedAt: null,
      remaining: null,
    })

    // Update room state
    this.roomManager.updateRoom(roomId, {
      timerEnd: newEndTime,
    })

    // Broadcast resume
    this.io.to(roomId).emit('timer:resume', {
      endTime: newEndTime,
    })

    this.logger.info(`Timer resumed for room ${roomId}`)
    return true
  }

  /**
   * Sync timer state to a specific client
   */
  syncTimer(roomId, socketId) {
    const timer = this.timers.get(roomId)
    const room = this.roomManager.getRoom(roomId)

    if (!timer || !room) return false

    const socket = this.io.sockets.sockets.get(socketId)
    if (!socket) return false

    const remaining = timer.pausedAt
      ? timer.remaining
      : Math.max(0, Math.ceil((timer.endTime - Date.now()) / 1000))

    socket.emit('timer:sync', {
      remaining,
      total: timer.duration,
      endTime: timer.endTime,
      paused: !!timer.pausedAt,
    })

    return true
  }

  /**
   * Get timer state for a room
   */
  getTimerState(roomId) {
    const timer = this.timers.get(roomId)
    if (!timer) return null

    return {
      duration: timer.duration,
      endTime: timer.endTime,
      startedAt: timer.startedAt,
      paused: !!timer.pausedAt,
      remaining: timer.pausedAt
        ? timer.remaining
        : Math.max(0, Math.ceil((timer.endTime - Date.now()) / 1000)),
    }
  }

  /**
   * Clean up timer for a room
   */
  cleanup(roomId) {
    this.stopTimer(roomId)
    this.timers.delete(roomId)
    this.logger.debug(`Timer cleaned up for room ${roomId}`)
  }
}

export default TimerService
