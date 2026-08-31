export const errorMiddleware = (err, req, res, next) => {
  console.error("========== SERVER ERROR ==========");
  console.error(err);
  console.error("==================================");

  return res.status(500).json({
    success: false,
    message: err.message || "Something went wrong on the server",
  });
};