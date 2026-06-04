import { apiClient } from './api.js';

const executeCode = async ({ code, language, stdin }) => {
  const response = await apiClient('/judge/execute', {
    method: 'POST',
    body: JSON.stringify({ code, language, stdin }),
  });

  return response.data;
};

const getExecutionStatus = async (token) => {
  const response = await apiClient(`/judge/status/${token}`);
  return response.data;
};

const getExecutionHistory = async () => {
  const response = await apiClient('/judge/history');
  return response.data.history;
};

export default {
  executeCode,
  getExecutionStatus,
  getExecutionHistory,
};
