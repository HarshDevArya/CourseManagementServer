export function errorHandler(err, req, res, next) {
  // eslint-disable-next-line no-console
  console.error(err);
  if (err.name === "ZodError") {
    return res.status(400).json({
      message: "Validation failed",
      errors:
        err.errors?.map((e) => ({ path: e.path, message: e.message })) || [],
    });
  }
  const status = err.status || 500;
  res.status(status).json({ message: err.message || "Internal Server Error" });
}
