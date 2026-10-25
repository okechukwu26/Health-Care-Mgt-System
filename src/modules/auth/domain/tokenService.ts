export interface AuthTokenPayload {
  tenantId: string;
  userId: string;
  membershipId: string;
}

export interface RefreshTokenPayload extends AuthTokenPayload {
  jti: string;
  tokenType: "access" | "refresh";
}
// Port for issuing/verifying session tokens — implementation (JWT, opaque
// token + Redis, whatever) lives in infrastructure.
export interface TokenService {
  signAccess(payload: Omit<RefreshTokenPayload, "tokenType">): string;
  signRefresh(payload: Omit<RefreshTokenPayload, "tokenType">): string;

  verifyAccess(token: string): RefreshTokenPayload;
  verifyRefresh(token: string): RefreshTokenPayload;

  getRefreshExpiry(): Date;
}
