// auth/application/refreshSession.usecase.ts
import { SessionRevokedReason } from "../../../generated/prisma/enums";
import { hashToken } from "../../../shared/kernel/hashToken";
import { PasswordHasher } from "../domain/passwordHasher";
import { SessionRevokedError } from "../domain/session.error";
import { SessionRepository } from "../domain/session.repository";
import { TokenService } from "../domain/tokenService";

export class RefreshSessionUseCase {
  constructor(
    private sessions: SessionRepository,
    private tokens: TokenService,
    private hasher: PasswordHasher,
  ) {}

  async execute(
    incomingRefreshToken: string,
  ): Promise<{ refreshToken: string; accessToken: string }> {
    const claims = this.tokens.verify(incomingRefreshToken); // throws if signature/exp invalid
    const session = await this.sessions.findByJti(claims.jti);

    if (!session || !session.isActive) {
      throw new SessionRevokedError();
    }

    const incomingHash = await this.hasher.hash(incomingRefreshToken);
    if (incomingHash !== session.currentTokenHash) {
      // jti matched a real session, but the token presented isn't the
      // current one for that session — this is a stale/reused token.
      // Nuke the whole session family, not just this one request.
      await this.sessions.revokeAllForUser(
        session.userId,
        session.tenantId,
        SessionRevokedReason.TOKEN_REUSE_DETECTED,
      );
      throw new SessionRevokedError();
    }

    const newJti = crypto.randomUUID();
    const newRefreshToken = this.tokens.signRefresh({
      userId: session.userId,
      tenantId: session.tenantId,
      jti: newJti,
    });

    await this.sessions.rotate({
      sessionId: session.id,
      newJti,
      newTokenHash: hashToken(newRefreshToken),
      newExpiresAt: this.tokens.getRefreshExpiry(),
    });

    const accessToken = this.tokens.signAccess({
      userId: session.userId,
      tenantId: session.tenantId,
    });

    return { refreshToken: newRefreshToken, accessToken };
  }
}
