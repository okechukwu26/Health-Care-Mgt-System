import jwt from "jsonwebtoken";
import { InvalidCredentialsError } from "../domain/patientAccount.errors";
import {
  PatientAuthTokenPayload,
  PatientTokenService,
} from "../domain/patientTokenService";

const SECRET = process.env.JWT_SECRET ?? "dev-secret-change-me";
const ACCESS_TOKEN_EXPIRES_IN = "24h";
const REFRESH_TOKEN_EXPIRES_IN = "30d";
const REFRESH_TOKEN_EXPIRES_MS = 30 * 24 * 60 * 60 * 1000;

export class JwtPatientTokenService implements PatientTokenService {
  signAccess(payload: Omit<PatientAuthTokenPayload, "tokenType">): string {
    return jwt.sign({ ...payload, tokenType: "access" }, SECRET, {
      expiresIn: ACCESS_TOKEN_EXPIRES_IN,
    });
  }

  signRefresh(payload: Omit<PatientAuthTokenPayload, "tokenType">): string {
    return jwt.sign({ ...payload, tokenType: "refresh" }, SECRET, {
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
      const payload = jwt.verify(token, SECRET) as PatientAuthTokenPayload;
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
