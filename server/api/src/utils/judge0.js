const languageMap = {
  javascript: 63,
  python: 71,
  java: 62,
  cpp: 54,
  'c++': 54,
};

export const getJudge0LanguageId = (language) => {
  const normalized = String(language || '').toLowerCase();
  const languageId = languageMap[normalized];
  if (!languageId) {
    const error = new Error(`Unsupported language: ${language}`);
    error.status = 422;
    throw error;
  }
  return languageId;
};

export const decodeBase64 = (value) => {
  if (typeof value !== 'string' || value.length === 0) {
    return null;
  }
  return Buffer.from(value, 'base64').toString('utf8');
};

export const normalizeJudge0Response = (submission) => {
  const status = submission.status || {};

  return {
    token: submission.token,
    status: status.description || 'Unknown',
    statusId: status.id || 0,
    stdout: decodeBase64(submission.stdout),
    stderr: decodeBase64(submission.stderr),
    compileOutput: decodeBase64(submission.compile_output),
    message: decodeBase64(submission.message),
    time: submission.time ?? null,
    memory: submission.memory ?? null,
    languageId: submission.language_id ?? null,
    completed: status.id >= 3,
  };
};
