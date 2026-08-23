export interface AuthTokenPayload {
    tenantId: string;
    userId: string;
    membershipId: string;
}
export interface RefreshTokenPayload extends AuthTokenPayload {
    jti: string;
}
export interface TokenService {
    signAccess(payload: RefreshTokenPayload): string;
    signRefresh(payload: RefreshTokenPayload): string;
    /** Verifies a refresh token's signature/expiry and returns its claims, including jti. */
    verify(token: string): RefreshTokenPayload;
    getRefreshExpiry(): Date;
}
//# sourceMappingURL=tokenService.d.ts.map