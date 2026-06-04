import { body } from 'express-validator';

export const joinQueueRules = [
  body('battleType').isIn(['1v1', 'team']).withMessage('Battle type must be 1v1 or team'),
];
