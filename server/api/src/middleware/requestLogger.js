const requestLogger = (morgan) => {
  return morgan('combined', {
    skip: (req, res) => req.originalUrl === '/health',
  });
};

export default requestLogger;
