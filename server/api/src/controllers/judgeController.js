import judgeService from '../services/judgeService.js';
import { sendError, sendSuccess } from '../utils/response.js';

const executeCode = async (req, res, next) => {
  try {
    const { code, language, stdin } = req.body;
    const userId = req.user.id;
    const submission = await judgeService.executeCode(userId, { code, language, stdin });
    return sendSuccess(res, 201, submission);
  } catch (error) {
    return sendError(next, error);
  }
};

const getSubmissionStatus = async (req, res, next) => {
  try {
    const result = await judgeService.getSubmissionStatus(req.params.token, req.user.id);
    return sendSuccess(res, 200, result);
  } catch (error) {
    return sendError(next, error);
  }
};

const getExecutionHistory = async (req, res, next) => {
  try {
    const history = await judgeService.getExecutionHistory(req.user.id);
    return sendSuccess(res, 200, { history });
  } catch (error) {
    return sendError(next, error);
  }
};

export default {
  executeCode,
  getSubmissionStatus,
  getExecutionHistory,
};
