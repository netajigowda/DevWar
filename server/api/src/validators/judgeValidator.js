import { body, param } from 'express-validator';

const supportedLanguages = ['javascript', 'python', 'java', 'cpp', 'c++'];

export const executeRules = [
  body('code').isString().trim().notEmpty().withMessage('Code is required'),
  body('language')
    .isString()
    .custom((language) => supportedLanguages.includes(language.toLowerCase()))
    .withMessage(`Language must be one of: ${supportedLanguages.join(', ')}`),
  body('stdin').optional().isString().withMessage('stdin must be a string'),
];

export const statusParams = [
  param('token').isString().trim().notEmpty().withMessage('Submission token is required'),
];
