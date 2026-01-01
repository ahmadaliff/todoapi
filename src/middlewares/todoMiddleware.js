export const errorHandler = (err, req, res, next) => {
  res.status(400).json({
    success: false,
    data: null,
    message: err.message,
  });
};

export const logger = (req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
};
