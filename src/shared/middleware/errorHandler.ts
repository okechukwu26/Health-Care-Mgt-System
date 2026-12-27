import { Request, Response, NextFunction } from "express";
import { BaseError } from "../../errors";
import { captureErrorLog } from "../../modules/monitoring/errorCapture.service";

export async function errorHandler(
  err: BaseError,
  req: Request,
  res: Response,
  next: NextFunction,
) {
  if (err.name === "ValidationError") err.statusCode = 400;
  const statusCode = err.statusCode || 500;
  const isProd = process.env.NODE_ENV === "production";

  if (statusCode >= 500) {
    console.error("[error]", req.method, req.originalUrl, err.message);
    void captureErrorLog(err, req, statusCode);
  }

  return res.status(statusCode).json({
    success: false,
    status: err.status || (statusCode >= 500 ? "Server Error" : "Error"),
    statusCode,
    message:
      isProd && statusCode >= 500
        ? "Internal server error"
        : err.message || "Internal server error",
  });
}
