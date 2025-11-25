const errorHandler = (err, req, res, next) => {
  const status = err.statusCode || 500;
  const message = err.message || "Unexpected error";
  console.error("API error:", err);
  res.status(status).json({ message });
};

export default errorHandler;
