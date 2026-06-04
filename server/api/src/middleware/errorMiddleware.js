const errorMiddleware = (err, _req, res, _next) => {
  const status = err.status || 500;
  const payload = {
    status: 'error',
    message: err.message || 'Internal server error',
    details: err.details || undefined,
  };

  if (process.env.NODE_ENV === 'development' && err.stack) {
    payload.stack = err.stack;
  }

  res.status(status).json(payload);
};

export default errorMiddleware;
