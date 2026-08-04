import { Request, Response, NextFunction } from "express";
import { DomainError } from "../kernel/domainError";
import { BaseError } from "../../errors";

/**
 * Domain-layer errors (thrown by entities/use-cases) get mapped to the right
 * status code here — so entities can throw plain, ORM-free errors like
 * `throw new DuplicateMedicalRecordNoError(...)` without knowing about HTTP.
 */
export function errorHandler(
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  if (err instanceof DomainError) {
    res.status(err.statusCode).json({ error: err.message, code: err.code });
    return;
  }

  throw new BaseError("Internal server error");
}
