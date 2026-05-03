export function notFound(req, res) {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
}

export function errorHandler(error, req, res, next) {
  void next;

  if (error.name === "CastError") {
    return res.status(400).json({ message: "Invalid id" });
  }

  if (error.code === 11000) {
    return res.status(409).json({ message: "Duplicate value", fields: error.keyValue });
  }

  const statusCode = error.statusCode || 500;
  const message = statusCode === 500 ? "Something went wrong" : error.message;

  if (process.env.NODE_ENV !== "production") {
    return res.status(statusCode).json({ message, stack: error.stack });
  }

  return res.status(statusCode).json({ message });
}
