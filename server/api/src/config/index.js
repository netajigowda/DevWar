import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config({ path: path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../.env') });

const env = process.env;

const config = {
  NODE_ENV: env.NODE_ENV || 'development',
  PORT: Number(env.PORT || 4000),
  JWT_SECRET: env.JWT_SECRET || 'change-me-please',
  JWT_EXPIRES_IN: env.JWT_EXPIRES_IN || '1h',
  RATE_LIMIT_WINDOW_MS: Number(env.RATE_LIMIT_WINDOW_MS || 60000),
  RATE_LIMIT_MAX_REQUESTS: Number(env.RATE_LIMIT_MAX_REQUESTS || 100),
  CORS_ORIGINS: env.CORS_ORIGINS || 'http://localhost:5173',
  JUDGE0_API_URL: env.JUDGE0_API_URL || 'https://judge0-ce.p.rapidapi.com',
  JUDGE0_API_KEY: env.JUDGE0_API_KEY || '',
  JUDGE0_API_HOST: env.JUDGE0_API_HOST || '',
  JUDGE0_POLL_INTERVAL_MS: Number(env.JUDGE0_POLL_INTERVAL_MS || 1000),
  OPENAI_API_URL: env.OPENAI_API_URL || 'https://api.openai.com/v1',
  OPENAI_API_KEY: env.OPENAI_API_KEY || '',
  OPENAI_MODEL: env.OPENAI_MODEL || 'gpt-4.1',
};

export default config;
