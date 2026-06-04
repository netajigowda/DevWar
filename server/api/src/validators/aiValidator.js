import { body } from 'express-validator'

export const aiAssistRules = [
  body('challenge').notEmpty().withMessage('Challenge object is required'),
  body('challenge.name').notEmpty().withMessage('Challenge name is required'),
  body('challenge.description').notEmpty().withMessage('Challenge description is required'),
  body('challenge.constraints').isArray().withMessage('Challenge constraints must be an array'),
  body('language').isString().notEmpty().withMessage('Language is required'),
  body('code').isString().withMessage('Code must be a string'),
  body('intent')
    .optional()
    .isIn(['hint', 'explanation', 'optimization', 'feedback', 'all'])
    .withMessage('Intent must be one of hint, explanation, optimization, feedback, or all'),
]
