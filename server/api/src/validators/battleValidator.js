import { body, param } from 'express-validator';

export const createBattleRules = [
  body('title').isString().trim().notEmpty().withMessage('Battle title is required'),
  body('difficulty').isIn(['easy', 'medium', 'hard']).withMessage('Difficulty must be easy, medium, or hard'),
];

export const battleIdParam = [
  param('battleId').isUUID().withMessage('Battle ID must be a UUID'),
];
