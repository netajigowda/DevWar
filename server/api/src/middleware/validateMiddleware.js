import { validationResult } from 'express-validator';

const validateMiddleware = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const error = new Error('Validation failed');
    error.status = 422;
    error.details = errors.array();
    return next(error);
  }

  next();
};

export default validateMiddleware;
