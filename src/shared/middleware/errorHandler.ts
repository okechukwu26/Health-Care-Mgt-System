import { Request, Response, NextFunction } from "express";
import { BaseError } from "../../errors";

export async function errorHandler(
  err: BaseError,
  req: Request,
  res: Response,
  next: NextFunction,
) {
  if (err.name === "ValidationError") err.statusCode = 400;
  console.log("error", err);

  return res.status(err.statusCode || 500).json({
    success: false,
    status: err.status,
    statusCode: err.statusCode,
    message: err.message,
  });
}
