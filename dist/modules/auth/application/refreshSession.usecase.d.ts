import { PasswordHasher } from "../domain/passwordHasher";
import { SessionRepository } from "../domain/session.repository";
import { TokenService } from "../domain/tokenService";
export declare class RefreshSessionUseCase {
    private sessions;
    private tokens;
    private hasher;
    constructor(sessions: SessionRepository, tokens: TokenService, hasher: PasswordHasher);
    execute(incomingRefreshToken: string): Promise<{
        refreshToken: string;
        accessToken: string;
    }>;
}
//# sourceMappingURL=refreshSession.usecase.d.ts.map