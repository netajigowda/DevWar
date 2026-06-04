import authService from '../services/authService.js';
import { sendError, sendSuccess } from '../utils/response.js';

const register = async (req, res, next) => {
  try {
    const user = await authService.register(req.body);
    return sendSuccess(res, 201, { user });
  } catch (error) {
    return sendError(next, error);
  }
};

const login = async (req, res, next) => {
  try {
    const payload = await authService.login(req.body);
    return sendSuccess(res, 200, payload);
  } catch (error) {
    return sendError(next, error);
  }
};

const profile = async (req, res, next) => {
  try {
    const user = await authService.getProfile(req.user.id);
    return sendSuccess(res, 200, { user });
  } catch (error) {
    return sendError(next, error);
  }
};

export default {
  register,
  login,
  profile,
};
