import { Logger } from '../utils/logger'

/**
 * Submission Event Handlers
 * 
 * Handles submission-related socket events:
 * - Run tests
 * - Test results
 * - Submit solution
 * - Opponent submission notifications
 */

export function registerSubmissionHandlers(io, socket) {
  const logger = new Logger('SubmissionHandlers')
  const roomManager = socket.data.roomManager

  /**
   * Run tests
   */
  socket.on('submission:run_tests', ({ roomId, code, language }, callback) => {
    try {
      const room = roomManager.getRoom(roomId)
      if (!room) {
        callback?.({ success: false, error: 'Room not found' })
        return
      }

      // Update user's code in room
      roomManager.updatePlayer(roomId, socket.id, { code, language })

      // Simulate test execution (integrate with actual test runner)
      const testResults = simulateTestExecution(code, language)

      // Broadcast test results to user only
      socket.emit('submission:test_result', {
        roomId,
        results: testResults,
      })

      callback?.({ success: true })
      logger.info(`Tests run by ${socket.data.userId} in room ${roomId}`)
    } catch (error) {
      logger.error('Run tests error:', error)
      callback?.({ success: false, error: error.message })
    }
  })

  /**
   * Submit solution
   */
  socket.on('submission:submit', ({ roomId, code, language }, callback) => {
    try {
      const room = roomManager.getRoom(roomId)
      if (!room) {
        callback?.({ success: false, error: 'Room not found' })
        return
      }

      // Update user's submission state
      roomManager.updatePlayer(roomId, socket.id, {
        code,
        language,
        hasSubmitted: true,
      })

      // Run full test suite
      const testResults = simulateTestExecution(code, language)
      const passedTests = testResults.filter(r => r.passed).length
      const totalTests = testResults.length

      // Notify opponent
      const opponent = roomManager.getOpponent(roomId, socket.id)
      if (opponent) {
        const opponentSocket = this.io.sockets.sockets.get(opponent.socketId)
        if (opponentSocket) {
          opponentSocket.emit('submission:opponent_submitted', {
            socketId: socket.id,
            passedTests,
            totalTests,
          })
        }
      }

      // Send result to submitter
      socket.emit('submission:success', {
        roomId,
        results: testResults,
        passedTests,
        totalTests,
      })

      callback?.({ success: true, results: testResults })
      logger.info(`Solution submitted by ${socket.data.userId} in room ${roomId}`)
    } catch (error) {
      logger.error('Submit error:', error)
      callback?.({ success: false, error: error.message })
    }
  })

  /**
   * Simulate test execution (replace with actual test runner)
   */
  function simulateTestExecution(code, language) {
    // This is a placeholder - integrate with actual test runner
    const mockTests = [
      { id: 1, passed: Math.random() > 0.2, input: 'test input 1', expected: 'expected 1', actual: 'actual 1' },
      { id: 2, passed: Math.random() > 0.3, input: 'test input 2', expected: 'expected 2', actual: 'actual 2' },
      { id: 3, passed: Math.random() > 0.25, input: 'test input 3', expected: 'expected 3', actual: 'actual 3' },
    ]
    return mockTests
  }
}
