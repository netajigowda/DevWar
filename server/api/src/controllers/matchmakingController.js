import matchmakingService from '../services/matchmakingService.js';
import { sendError, sendSuccess } from '../utils/response.js';

const joinQueue = async (req, res, next) => {
  try {
    const queueStatus = await matchmakingService.joinQueue(req.user.id, req.body.battleType);
    return sendSuccess(res, 200, queueStatus);
  } catch (error) {
    return sendError(next, error);
  }
};

const leaveQueue = async (req, res, next) => {
  try {
    const result = await matchmakingService.leaveQueue(req.user.id);
    return sendSuccess(res, 200, result);
  } catch (error) {
    return sendError(next, error);
  }
};

const getQueueStatus = async (req, res, next) => {
  try {
    const status = await matchmakingService.getStatus(req.user.id);
    return sendSuccess(res, 200, status);
  } catch (error) {
    return sendError(next, error);
  }
};

export default {
  joinQueue,
  leaveQueue,
  getQueueStatus,
};
