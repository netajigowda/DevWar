import { useState, useEffect, useRef, useCallback } from 'react';
import judgeService from '@/services/judgeService.js';

const POLL_INTERVAL_MS = 1000;

export function useJudgeExecution() {
  const [executionResult, setExecutionResult] = useState(null);
  const [executionHistory, setExecutionHistory] = useState([]);
  const [isExecuting, setIsExecuting] = useState(false);
  const [isPolling, setIsPolling] = useState(false);
  const [error, setError] = useState(null);
  const [currentToken, setCurrentToken] = useState(null);
  const pollRef = useRef(null);

  const clearPoll = useCallback(() => {
    if (pollRef.current) {
      clearTimeout(pollRef.current);
      pollRef.current = null;
    }
  }, []);

  const fetchHistory = useCallback(async () => {
    try {
      const history = await judgeService.getExecutionHistory();
      setExecutionHistory(history);
    } catch (err) {
      console.error(err);
    }
  }, []);

  useEffect(() => {
    fetchHistory();
    return () => clearPoll();
  }, [fetchHistory, clearPoll]);

  const pollStatus = useCallback(
    async (token) => {
      setIsPolling(true);
      try {
        const status = await judgeService.getExecutionStatus(token);
        setExecutionResult(status);

        if (status.completed) {
          setIsExecuting(false);
          setCurrentToken(null);
          setIsPolling(false);
          await fetchHistory();
          return;
        }

        pollRef.current = setTimeout(() => pollStatus(token), POLL_INTERVAL_MS);
      } catch (err) {
        setError(err.message || 'Execution polling failed');
        setIsExecuting(false);
        setIsPolling(false);
      }
    },
    [fetchHistory],
  );

  const execute = useCallback(
    async ({ code, language, stdin }) => {
      setError(null);
      setExecutionResult(null);
      setIsExecuting(true);

      try {
        const { token } = await judgeService.executeCode({ code, language, stdin });
        setCurrentToken(token);
        pollStatus(token);
      } catch (err) {
        setError(err.message || 'Code execution failed');
        setIsExecuting(false);
      }
    },
    [pollStatus],
  );

  const cancelExecution = useCallback(() => {
    clearPoll();
    setIsExecuting(false);
    setIsPolling(false);
    setCurrentToken(null);
  }, [clearPoll]);

  return {
    executionResult,
    executionHistory,
    isExecuting,
    isPolling,
    currentToken,
    error,
    execute,
    cancelExecution,
    refreshHistory: fetchHistory,
  };
}

export default useJudgeExecution;
