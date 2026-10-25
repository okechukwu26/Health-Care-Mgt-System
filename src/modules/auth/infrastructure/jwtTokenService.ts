import jwt from "jsonwebtoken";
import { TokenService, RefreshTokenPayload } from "../domain/tokenService";
import { InvalidCredentialsError } from "../domain/user.errors";

const SECRET = process.env.JWT_SECRET ?? "dev-secret-change-me";
const ACCESS_TOKEN_EXPIRES_IN = "24h";
const REFRESH_TOKEN_EXPIRES_IN = "30d";
const REFRESH_TOKEN_EXPIRES_MS = 30 * 24 * 60 * 60 * 1000;

export class JwtTokenService implements TokenService {
  signAccess(payload: Omit<RefreshTokenPayload, "tokenType">): string {
    return jwt.sign({ ...payload, tokenType: "access" }, SECRET, {
      expiresIn: ACCESS_TOKEN_EXPIRES_IN,
    });
  }

  signRefresh(payload: Omit<RefreshTokenPayload, "tokenType">): string {
    return jwt.sign({ ...payload, tokenType: "refresh" }, SECRET, {
      expiresIn: REFRESH_TOKEN_EXPIRES_IN,
    });
  }

  verifyAccess(token: string): RefreshTokenPayload {
    return this.verify(token, "access");
  }

  verifyRefresh(token: string): RefreshTokenPayload {
    return this.verify(token, "refresh");
  }

  private verify(
    token: string,
    expectedTokenType: RefreshTokenPayload["tokenType"],
  ): RefreshTokenPayload {
    try {
      const payload = jwt.verify(token, SECRET) as RefreshTokenPayload;
      if (payload.tokenType !== expectedTokenType) {
        throw new InvalidCredentialsError();
      }
      return payload;
    } catch {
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
