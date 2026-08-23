import jwt from "jsonwebtoken";
import { InvalidCredentialsError } from "../domain/user.errors";
const SECRET = process.env.JWT_SECRET ?? "dev-secret-change-me";
const ACCESS_TOKEN_EXPIRES_IN = "24h";
const REFRESH_TOKEN_EXPIRES_IN = "30d";
const REFRESH_TOKEN_EXPIRES_MS = 30 * 24 * 60 * 60 * 1000;
export class JwtTokenService {
    signAccess(payload) {
        return jwt.sign(payload, SECRET, { expiresIn: ACCESS_TOKEN_EXPIRES_IN });
    }
    signRefresh(payload) {
        return jwt.sign(payload, SECRET, { expiresIn: REFRESH_TOKEN_EXPIRES_IN });
    }
    verify(token) {
        try {
            return jwt.verify(token, SECRET);
        }
        catch (err) {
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
    getRefreshExpiry() {
        return new Date(Date.now() + REFRESH_TOKEN_EXPIRES_MS);
    }
}
//# sourceMappingURL=jwtTokenService.js.map