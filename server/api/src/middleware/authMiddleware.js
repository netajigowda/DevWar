import { verifyToken } from '../utils/jwt.js';

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      const error = new Error('Authorization header missing or malformed');
      error.status = 401;
      throw error;
    }

    const token = authHeader.replace('Bearer ', '');
    const payload = verifyToken(token);
    req.user = payload;
    next();
  } catch (error) {
    error.status = error.status || 401;
    next(error);
  }
};

export default authMiddleware;
