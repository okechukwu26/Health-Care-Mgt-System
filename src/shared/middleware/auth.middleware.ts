import { Request, Response, NextFunction } from "express";
import { JwtTokenService } from "../../modules/auth/infrastructure/jwtTokenService";
import { ForbiddenError } from "../../errors";

const tokenService = new JwtTokenService();

/**
 * Verifies the bearer token issued by LoginUserUseCase and populates
 * req.auth = { tenantId, userId } — tenantScope middleware reads that next.
 */
export function authenticate(
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  const header = req.header("authorization");
  const token = header?.startsWith("Bearer ")
    ? header.slice("Bearer ".length)
    : undefined;

  if (!token) {
    throw new ForbiddenError("Missing bearer token");
  }

  try {
    const payload = tokenService.verify(token);
    req.auth = { tenantId: payload.tenantId, userId: payload.userId };
    next();
  } catch (err) {
    next(err);
  }
}
