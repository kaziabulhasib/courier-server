// handle 404 not found

export const notFoundHandler = (req, res, next) => {
 res.status(404).json({ message: "Not found" });

}

// centralized error handler middleware
export const errorHandler = (err, req, res, next) => {
  console.error("Err",err);
  const statusCode = err.status || 500;

 res.status(statusCode).json({ message: err.message || "Internal server error" });
}