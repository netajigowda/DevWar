import config from '../config/index.js';
import executionHistoryModel from '../models/judgeExecutionModel.js';
import { getJudge0LanguageId, normalizeJudge0Response } from '../utils/judge0.js';

const buildJudge0Headers = () => {
  const headers = {
    'Content-Type': 'application/json',
  };

  if (config.JUDGE0_API_KEY) {
    headers['X-RapidAPI-Key'] = config.JUDGE0_API_KEY;
  }

  if (config.JUDGE0_API_HOST) {
    headers['X-RapidAPI-Host'] = config.JUDGE0_API_HOST;
  }

  return headers;
};

const callJudge0 = async (path, options = {}) => {
  const url = `${config.JUDGE0_API_URL.replace(/\/$/, '')}${path}`;
  const response = await fetch(url, {
    headers: buildJudge0Headers(),
    ...options,
  });

  if (!response.ok) {
    const message = `Judge0 API error (${response.status})`;
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }

  return response.json();
};

const executeCode = async (userId, { code, language, stdin }) => {
  const languageId = getJudge0LanguageId(language);
  const payload = {
    source_code: code,
    language_id: languageId,
    stdin: stdin || '',
    base64_encoded: true,
    wait: false,
  };

  const response = await callJudge0('/submissions?base64_encoded=true&wait=false', {
    method: 'POST',
    body: JSON.stringify(payload),
  });

  const token = response.token || null;
  if (!token) {
    const error = new Error('Failed to create Judge0 submission');
    error.status = 502;
    throw error;
  }

  const entry = {
    id: token,
    userId,
    language,
    codeSnippet: code.slice(0, 512),
    createdAt: new Date().toISOString(),
    status: 'queued',
    judgeToken: token,
  };

  await executionHistoryModel.saveEntry(entry);

  return {
    token,
    status: 'queued',
  };
};

const getSubmissionStatus = async (token, userId) => {
  const response = await callJudge0(
    `/submissions/${token}?base64_encoded=true&fields=token,status,stdout,stderr,compile_output,message,time,memory,language_id`,
  );

  const result = normalizeJudge0Response(response);
  const isComplete = result.statusId >= 3;

  if (isComplete) {
    await executionHistoryModel.updateEntry(userId, token, {
      status: result.status,
      completedAt: new Date().toISOString(),
      runtime: result.time,
      memory: result.memory,
      compileOutput: result.compileOutput,
      stderr: result.stderr,
      stdout: result.stdout,
      message: result.message,
      statusId: result.statusId,
      completed: true,
    });
  }

  return result;
};

const getExecutionHistory = async (userId) => {
  return executionHistoryModel.getHistory(userId);
};

export default {
  executeCode,
  getSubmissionStatus,
  getExecutionHistory,
};
