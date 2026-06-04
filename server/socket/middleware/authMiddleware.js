import { Logger } from '../utils/logger'

/**
 * Authentication Middleware
 * 
 * Validates socket connections and attaches user data
 */

const logger = new Logger('AuthMiddleware')

export function authenticateSocket(socket, next) {
  try {
    const { token, userId } = socket.handshake.auth

    if (!token || !userId) {
      logger.warn('Connection rejected: Missing authentication credentials')
      return next(new Error('Authentication failed: Missing credentials'))
    }

    // Validate token (implement your JWT validation here)
    // const decoded = verifyToken(token)
    // if (!decoded || decoded.userId !== userId) {
    //   return next(new Error('Authentication failed: Invalid token'))
    // }

    // Attach user data to socket
    socket.data.userId = userId
    socket.data.authenticated = true
    socket.data.authenticatedAt = Date.now()

    logger.info(`Socket authenticated: ${socket.id} (User: ${userId})`)
    next()
  } catch (error) {
    logger.error('Authentication error:', error)
    next(new Error('Authentication failed'))
  }
}

/**
 * Rate limiting middleware
 * Prevents abuse of socket events
 */
const rateLimits = new Map() // socketId -> { event: { count, resetTime } }

export function rateLimit(maxRequests = 10, windowMs = 60000) {
  return (socket, event, next) => {
    const socketId = socket.id
    const now = Date.now()

    if (!rateLimits.has(socketId)) {
      rateLimits.set(socketId, new Map())
    }

    const socketLimits = rateLimits.get(socketId)
    const eventLimit = socketLimits.get(event) || { count: 0, resetTime: now + windowMs }

    // Reset if window expired
    if (now > eventLimit.resetTime) {
      eventLimit.count = 0
      eventLimit.resetTime = now + windowMs
    }

    // Check limit
    if (eventLimit.count >= maxRequests) {
      logger.warn(`Rate limit exceeded for ${socketId} on event ${event}`)
      return next(new Error('Rate limit exceeded'))
    }

    eventLimit.count++
    socketLimits.set(event, eventLimit)
    next()
  }
}

/**
 * Cleanup rate limits on disconnect
 */
export function cleanupRateLimits(socketId) {
  rateLimits.delete(socketId)
}
