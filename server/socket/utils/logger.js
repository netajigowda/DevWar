/**
 * Logger Utility for Socket.IO Server
 * Provides structured logging with different levels
 */

class Logger {
  constructor(context = 'Socket') {
    this.context = context
    this.levels = {
      ERROR: 'ERROR',
      WARN: 'WARN',
      INFO: 'INFO',
      DEBUG: 'DEBUG',
    }
  }

  formatMessage(level, message, data = null) {
    const timestamp = new Date().toISOString()
    const prefix = `[${timestamp}] [${level}] [${this.context}]`
    return data ? `${prefix} ${message} - ${JSON.stringify(data)}` : `${prefix} ${message}`
  }

  error(message, data = null) {
    console.error(this.formatMessage(this.levels.ERROR, message, data))
  }

  warn(message, data = null) {
    console.warn(this.formatMessage(this.levels.WARN, message, data))
  }

  info(message, data = null) {
    console.log(this.formatMessage(this.levels.INFO, message, data))
  }

  debug(message, data = null) {
    if (process.env.NODE_ENV === 'development') {
      console.log(this.formatMessage(this.levels.DEBUG, message, data))
    }
  }
}

export default Logger
