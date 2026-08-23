import { TokenService, RefreshTokenPayload } from "../domain/tokenService";
export declare class JwtTokenService implements TokenService {
    signAccess(payload: RefreshTokenPayload): string;
    signRefresh(payload: RefreshTokenPayload): string;
    verify(token: string): RefreshTokenPayload;
    getRefreshExpiry(): Date;
}
//# sourceMappingURL=jwtTokenService.d.ts.map