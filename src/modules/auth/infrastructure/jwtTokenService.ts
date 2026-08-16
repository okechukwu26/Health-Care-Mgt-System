import jwt from "jsonwebtoken";
import {
  TokenService,
  AuthTokenPayload,
  RefreshTokenPayload,
} from "../domain/tokenService";
import { InvalidCredentialsError } from "../domain/user.errors";

const SECRET = process.env.JWT_SECRET ?? "dev-secret-change-me";
const ACCESS_TOKEN_EXPIRES_IN = "24h";
const REFRESH_TOKEN_EXPIRES_IN = "30d";
const REFRESH_TOKEN_EXPIRES_MS = 30 * 24 * 60 * 60 * 1000;

export class JwtTokenService implements TokenService {
  signAccess(payload: RefreshTokenPayload): string {
    return jwt.sign(payload, SECRET, { expiresIn: ACCESS_TOKEN_EXPIRES_IN });
  }

  signRefresh(payload: RefreshTokenPayload): string {
    return jwt.sign(payload, SECRET, { expiresIn: REFRESH_TOKEN_EXPIRES_IN });
  }

  verify(token: string): RefreshTokenPayload {
    try {
      return jwt.verify(token, SECRET) as RefreshTokenPayload;
    } catch (err) {
      // if (err instanceof jwt.TokenExpiredError) {
      //   console.log({ event: "refresh_token_expired" });
      // } else {
      //   console.warn({
      //     event: "refresh_token_invalid",
      //     name: err instanceof Error ? err.name : "unknown",
      //   });
      // }
      throw new InvalidCredentialsError();
    }
  }

  getRefreshExpiry(): Date {
    return new Date(Date.now() + REFRESH_TOKEN_EXPIRES_MS);
  }
}
