import { Request, Response, NextFunction } from "express";
import crypto from "node:crypto";
import { PatientAccountStatus } from "../../generated/prisma/enums";
import { JwtPatientTokenService } from "../../modules/patientAccount/infrastructure/jwtPatientTokenService";
import { PrismaPatientSessionRepository } from "../../modules/patientAccount/infrastructure/prismaPatientSession.repository";
import { PatientAuthContext } from "../../types/express";
import { DomainError } from "../kernel/domainError";
import { db } from "../kernel/prisma";

const tokenService = new JwtPatientTokenService();
const sessionRepo = new PrismaPatientSessionRepository();

class UnauthorizedError extends DomainError {
  readonly statusCode = 401;
  readonly code = "UNAUTHORIZED";
}

class ForbiddenError extends DomainError {
  readonly statusCode = 403;
  readonly code = "FORBIDDEN";
}

function sha256(value: string): string {
  return crypto.createHash("sha256").update(value).digest("hex");
}

export async function authenticatePatient(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    console.log("got here");
    const header = req.header("authorization") ?? "";
    const rawToken = header.startsWith("Bearer ") ? header.slice(7) : "";
    if (!rawToken) throw new UnauthorizedError("Missing bearer token");

    const payload = tokenService.verify(rawToken);
    if (!payload.jti) throw new UnauthorizedError("Token missing jti claim");
    console.log({ payload });
    const session = await sessionRepo.findByJti(payload.jti);
    if (!session) throw new UnauthorizedError("Session not found");

    const now = new Date();
    if (!session.isValid(now)) {
      throw new UnauthorizedError(
        "Session expired or revoked — please log in again",
      );
    }

    if (!session.matchesTokenHash(sha256(rawToken))) {
      throw new UnauthorizedError(
        "Token has been rotated — please log in again",
      );
    }

    const account = await db().patientAccount.findFirst({
      where: {
        id: payload.patientAccountId,
        tenantId: payload.tenantId,
        deletedAt: null,
      },
      select: {
        id: true,
        patientId: true,
        tenantId: true,
        status: true,
      },
    });

    if (!account) throw new UnauthorizedError("Patient account not found");
    if (account.tenantId !== payload.tenantId) {
      throw new ForbiddenError("Token tenant does not match account");
    }
    if (
      account.status === PatientAccountStatus.SUSPENDED ||
      account.status === PatientAccountStatus.DISABLED
    ) {
      throw new ForbiddenError(`Account is ${account.status.toLowerCase()}`);
    }

    sessionRepo.touchLastUsed(session.id).catch((err) => {
      console.error("[authenticatePatient] touchLastUsed failed", err);
    });

    req.patientAuth = {
      patientAccountId: account.id,
      patientId: account.patientId,
      tenantId: account.tenantId,
      sessionId: session.id,
    } as PatientAuthContext;

    next();
  } catch (err) {
    next(err);
  }
}
