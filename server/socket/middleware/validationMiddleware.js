import { Logger } from '../utils/logger'

/**
 * Validation Middleware
 * 
 * Validates incoming socket event data
 */

const logger = new Logger('ValidationMiddleware')

/**
 * Validate room ID format
 */
export function validateRoomId(roomId) {
  if (!roomId || typeof roomId !== 'string') {
    return false
  }
  // Room ID should be alphanumeric with hyphens
  return /^[a-zA-Z0-9-]{10,50}$/.test(roomId)
}

/**
 * Validate user data
 */
export function validateUserData(userData) {
  if (!userData || typeof userData !== 'object') {
    return false
  }

  const { userId, username } = userData

  if (!userId || typeof userId !== 'string') {
    return false
  }

  if (!username || typeof username !== 'string' || username.length < 2 || username.length > 30) {
    return false
  }

  return true
}

/**
 * Validate code data
 */
export function validateCodeData(data) {
  if (!data || typeof data !== 'object') {
    return false
  }

  const { roomId, code, language } = data

  if (!validateRoomId(roomId)) {
    return false
  }

  if (code && typeof code !== 'string') {
    return false
  }

  if (language && !['javascript', 'python', 'rust', 'cpp'].includes(language)) {
    return false
  }

  return true
}

/**
 * Validate matchmaking config
 */
export function validateMatchmakingConfig(config) {
  if (!config || typeof config !== 'object') {
    return false
  }

  const { elo, preferredLanguages } = config

  if (elo !== undefined && (typeof elo !== 'number' || elo < 0 || elo > 3000)) {
    return false
  }

  if (preferredLanguages && !Array.isArray(preferredLanguages)) {
    return false
  }

  return true
}

/**
 * Generic validation middleware factory
 */
export function validateEvent(validator) {
  return (socket, data, next) => {
    try {
      if (!validator(data)) {
        logger.warn(`Validation failed for event from ${socket.id}`)
        return next(new Error('Validation failed'))
      }
      next()
    } catch (error) {
      logger.error('Validation error:', error)
      next(new Error('Validation error'))
    }
  }
}

/**
 * Sanitize user input
 */
export function sanitizeInput(input) {
  if (typeof input !== 'string') {
    return input
  }

  // Remove potentially dangerous characters
  return input
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, 10000) // Limit length
}
