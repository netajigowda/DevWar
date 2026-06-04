export const sendSuccess = (res, status, data) => {
  return res.status(status).json({ status: 'success', data });
};

export const sendError = (next, error) => {
  return next(error);
};
