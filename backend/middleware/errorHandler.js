module.exports = (err, req, res, next) => {
  let status = 500;
  let message = 'Something went wrong!';

  if (err.name === 'ValidationError') {
    status = 400;
    message = err.message;
  } else if (err.name === 'CastError') {
    status = 400;
    message = 'Invalid ID format';
  } else if (err.code === 11000) { // Duplicate key error
    status = 409;
    message = 'Duplicate incident';
  }

  res.status(status).json({
    success: false,
    message
  });
};