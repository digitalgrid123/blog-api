const errorHandler = (err, req, res, next) => {
  console.error(err.stack); // Use console.error for error logging
  let status = err.status || 500;
  let message = err.message || "Something went wrong";

  // Handle Mongoose validation errors
  if (err.name === "ValidationError") {
    status = 400;
    message = Object.values(err.errors)
      .map((val) => val.message)
      .join(", ");
  }

  // Handle Mongoose CastError (invalid ObjectId)
  if (err.name === "CastError") {
    status = 400;
    message = "Invalid ID format";
  }

  res.status(status).json({
    error: {
      message,
      status,
    },
  });
};

module.exports = errorHandler;
