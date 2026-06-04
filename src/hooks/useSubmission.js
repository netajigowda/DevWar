import { useState, useCallback, useEffect } from 'react'
import { useSocket } from './useSocket'
import { SocketEvents } from '@/lib/socket/socketEvents'

/**
 * Submission Hook
 * 
 * Handles test execution and solution submission
 * Provides test results and opponent submission notifications
 */

export function useSubmission(roomId) {
  const { on, emit, isConnected } = useSocket()
  const [testResults, setTestResults] = useState([])
  const [isRunningTests, setIsRunningTests] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submissionResult, setSubmissionResult] = useState(null)
  const [opponentSubmitted, setOpponentSubmitted] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!isConnected || !roomId) return

    // Listen for test results
    const unsubscribeTestResult = on(SocketEvents.SUBMISSION.TEST_RESULT, (data) => {
      setTestResults(data.results)
      setIsRunningTests(false)
    })

    // Listen for submission success
    const unsubscribeSubmitSuccess = on(SocketEvents.SUBMISSION.SUBMIT_SUCCESS, (data) => {
      setSubmissionResult(data)
      setIsSubmitting(false)
    })

    // Listen for submission failure
    const unsubscribeSubmitFailure = on(SocketEvents.SUBMISSION.SUBMIT_FAILURE, (data) => {
      setError(data.error || 'Submission failed')
      setIsSubmitting(false)
    })

    // Listen for opponent submission
    const unsubscribeOpponentSubmitted = on(SocketEvents.SUBMISSION.OPPONENT_SUBMITTED, (data) => {
      setOpponentSubmitted(data)
    })

    return () => {
      unsubscribeTestResult()
      unsubscribeSubmitSuccess()
      unsubscribeSubmitFailure()
      unsubscribeOpponentSubmitted()
    }
  }, [isConnected, roomId, on])

  /**
   * Run tests
   */
  const runTests = useCallback((code, language) => {
    if (!roomId) return
    
    setError(null)
    setIsRunningTests(true)
    emit(SocketEvents.SUBMISSION.RUN_TESTS, { roomId, code, language }, (response) => {
      if (!response.success) {
        setError(response.error || 'Failed to run tests')
        setIsRunningTests(false)
      }
    })
  }, [emit, roomId])

  /**
   * Submit solution
   */
  const submitSolution = useCallback((code, language) => {
    if (!roomId) return
    
    setError(null)
    setIsSubmitting(true)
    emit(SocketEvents.SUBMISSION.SUBMIT, { roomId, code, language }, (response) => {
      if (!response.success) {
        setError(response.error || 'Submission failed')
        setIsSubmitting(false)
      }
    })
  }, [emit, roomId])

  /**
   * Reset submission state
   */
  const resetSubmission = useCallback(() => {
    setTestResults([])
    setIsRunningTests(false)
    setIsSubmitting(false)
    setSubmissionResult(null)
    setOpponentSubmitted(null)
    setError(null)
  }, [])

  return {
    testResults,
    isRunningTests,
    isSubmitting,
    submissionResult,
    opponentSubmitted,
    error,
    runTests,
    submitSolution,
    resetSubmission,
  }
}

export default useSubmission
