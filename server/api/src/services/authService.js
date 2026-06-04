import bcrypt from 'bcryptjs';
import config from '../config/index.js';
import userService from './userService.js';
import { createToken } from '../utils/jwt.js';

const register = async ({ email, password, username }) => {
  const existing = await userService.findByEmail(email);
  if (existing) {
    const error = new Error('Email is already registered');
    error.status = 409;
    throw error;
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await userService.createUser({ email, username, password: hashedPassword });
  return { id: user.id, email: user.email, username: user.username };
};

const login = async ({ email, password }) => {
  const user = await userService.findByEmail(email);
  if (!user) {
    const error = new Error('Invalid email or password');
    error.status = 401;
    throw error;
  }

  const passwordMatches = await bcrypt.compare(password, user.password);
  if (!passwordMatches) {
    const error = new Error('Invalid email or password');
    error.status = 401;
    throw error;
  }

  return {
    token: createToken({ id: user.id, email: user.email, username: user.username }),
    expiresIn: config.JWT_EXPIRES_IN,
  };
};

const getProfile = async (userId) => {
  const user = await userService.findById(userId);
  if (!user) {
    const error = new Error('User not found');
    error.status = 404;
    throw error;
  }

  return { id: user.id, email: user.email, username: user.username };
};

export default {
  register,
  login,
  getProfile,
};
