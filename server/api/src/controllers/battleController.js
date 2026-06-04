import battleService from '../services/battleService.js';
import { sendError, sendSuccess } from '../utils/response.js';

const getBattles = async (req, res, next) => {
  try {
    const battles = await battleService.listBattles();
    return sendSuccess(res, 200, { battles });
  } catch (error) {
    return sendError(next, error);
  }
};

const getBattle = async (req, res, next) => {
  try {
    const battle = await battleService.getBattle(req.params.battleId);
    return sendSuccess(res, 200, { battle });
  } catch (error) {
    return sendError(next, error);
  }
};

const createBattle = async (req, res, next) => {
  try {
    const battle = await battleService.createBattle(req.body, req.user.id);
    return sendSuccess(res, 201, { battle });
  } catch (error) {
    return sendError(next, error);
  }
};

const joinBattle = async (req, res, next) => {
  try {
    const result = await battleService.joinBattle(req.params.battleId, req.user.id);
    return sendSuccess(res, 200, result);
  } catch (error) {
    return sendError(next, error);
  }
};

export default {
  getBattles,
  getBattle,
  createBattle,
  joinBattle,
};
