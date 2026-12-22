const notFound = (req, res, next) => {
  res.status(404).json({ message: `Route not found: ${req.originalUrl}` });
};

// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  console.error(err);

  // Mongoose bad ObjectId
  if (err.name === "CastError") {
    return res.status(400).json({ message: "Invalid ID format" });
  }

  // Mongoose duplicate key
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || "field";
    if (field === "date" || err.keyValue?.timeSlot) {
      return res.status(409).json({ message: "That time slot has just been booked. Please pick another." });
    }
    return res.status(409).json({ message: `${field} already exists` });
  }

  // Mongoose validation error
  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ message: messages.join(", ") });
  }

  // Multer file-upload errors (size limit, bad file type, etc.)
  if (err.name === "MulterError" || /image files/i.test(err.message || "")) {
    return res.status(400).json({ message: err.message });
  }

  const statusCode = err.statusCode && err.statusCode !== 200 ? err.statusCode : 500;
  res.status(statusCode).json({ message: err.message || "Server error" });
};

module.exports = { notFound, errorHandler };
