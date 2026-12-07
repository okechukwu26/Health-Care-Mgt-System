import jwt from "jsonwebtoken";
import { InvalidCredentialsError } from "../domain/patientAccount.errors";
import {
  PatientAuthTokenPayload,
  PatientTokenService,
} from "../domain/patientTokenService";

function resolveJwtSecret(): string {
  const configured = process.env.JWT_SECRET || process.env.JWT_AUTH_SECRET;
  if (configured && configured.trim().length > 0) {
    return configured;
  }
  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "JWT_SECRET (or JWT_AUTH_SECRET) must be set in production",
    );
  }
  return "dev-only-local-secret-do-not-use-in-prod";
}

const SECRET = resolveJwtSecret();
const JWT_ALGORITHM: jwt.Algorithm = "HS256";
const ACCESS_TOKEN_EXPIRES_IN = "24h";
const REFRESH_TOKEN_EXPIRES_IN = "30d";
const REFRESH_TOKEN_EXPIRES_MS = 30 * 24 * 60 * 60 * 1000;

export class JwtPatientTokenService implements PatientTokenService {
  signAccess(payload: Omit<PatientAuthTokenPayload, "tokenType">): string {
    return jwt.sign({ ...payload, tokenType: "access" }, SECRET, {
      algorithm: JWT_ALGORITHM,
      expiresIn: ACCESS_TOKEN_EXPIRES_IN,
    });
  }

  signRefresh(payload: Omit<PatientAuthTokenPayload, "tokenType">): string {
    return jwt.sign({ ...payload, tokenType: "refresh" }, SECRET, {
      algorithm: JWT_ALGORITHM,
      expiresIn: REFRESH_TOKEN_EXPIRES_IN,
    });
  }

  verifyAccess(token: string): PatientAuthTokenPayload {
    return this.verify(token, "access");
  }

  verifyRefresh(token: string): PatientAuthTokenPayload {
    return this.verify(token, "refresh");
  }

  private verify(
    token: string,
    expectedTokenType: PatientAuthTokenPayload["tokenType"],
  ): PatientAuthTokenPayload {
    try {
      const payload = jwt.verify(token, SECRET, {
        algorithms: [JWT_ALGORITHM],
      }) as PatientAuthTokenPayload;
      if (payload.type !== "patient" || payload.tokenType !== expectedTokenType) {
        throw new InvalidCredentialsError();
      }
      return payload;
    } catch {
      throw new InvalidCredentialsError();
    }
  }

  getRefreshExpiry(): Date {
    return new Date(Date.now() + REFRESH_TOKEN_EXPIRES_MS);
  }
}
