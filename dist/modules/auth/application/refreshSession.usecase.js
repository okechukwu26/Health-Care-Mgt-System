// auth/application/refreshSession.usecase.ts
import { SessionRevokedReason } from "../../../generated/prisma/enums";
import { hashToken } from "../../../shared/kernel/hashToken";
import { runInTransaction } from "../../../shared/kernel/prisma";
import { SessionRevokedError } from "../domain/session.error";
export class RefreshSessionUseCase {
    sessions;
    tokens;
    hasher;
    constructor(sessions, tokens, hasher) {
        this.sessions = sessions;
        this.tokens = tokens;
        this.hasher = hasher;
    }
    async execute(incomingRefreshToken) {
        const claims = this.tokens.verify(incomingRefreshToken);
        const session = await this.sessions.findByJti(claims.jti);
        if (!session || !session.isActive) {
            throw new SessionRevokedError();
        }
        await this.hasher.hash(incomingRefreshToken);
        return await runInTransaction(async () => {
            if (session.jti !== claims.jti) {
                // jti matched a real session, but the token presented isn't the
                // current one for that session — this is a stale/reused token.
                // Nuke the whole session family, not just this one request.
                await this.sessions.revokeAllForUser(session.userId, session.membershipId, SessionRevokedReason.TOKEN_REUSE_DETECTED);
                throw new SessionRevokedError();
            }
            const newJti = crypto.randomUUID();
            const newRefreshToken = this.tokens.signRefresh({
                userId: session.userId,
                tenantId: claims.tenantId,
                jti: newJti,
                membershipId: session.membershipId,
            });
            await this.sessions.rotate({
                sessionId: session.id,
                newJti,
                newTokenHash: hashToken(newRefreshToken),
                newExpiresAt: this.tokens.getRefreshExpiry(),
            });
            const accessToken = this.tokens.signAccess({
                userId: session.userId,
                tenantId: claims.tenantId,
                jti: newJti,
                membershipId: session.membershipId,
            });
            return { refreshToken: newRefreshToken, accessToken };
        });
    }
}
//# sourceMappingURL=refreshSession.usecase.js.map