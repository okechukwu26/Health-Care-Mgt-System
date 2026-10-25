import { SessionRevokedReason } from "../../../generated/prisma/enums";
import { hashToken } from "../../../shared/kernel/hashToken";
import { runInTransaction } from "../../../shared/kernel/prisma";
import { SessionRevokedError } from "../../auth/domain/session.error";
import { PatientSessionRepository } from "../domain/patientSession.repository";
import { PatientTokenService } from "../domain/patientTokenService";

export class RefreshPatientSessionUseCase {
  constructor(
    private sessions: PatientSessionRepository,
    private tokens: PatientTokenService,
  ) {}

  async execute(
    incomingRefreshToken: string,
  ): Promise<{ accessToken: string; refreshToken: string }> {
    const claims = this.tokens.verifyRefresh(incomingRefreshToken);
    const session = await this.sessions.findByJti(claims.jti);

    if (!session || !session.isActive) {
      throw new SessionRevokedError();
    }

    if (!session.matchesTokenHash(hashToken(incomingRefreshToken))) {
      await this.sessions.revokeAllForAccount(
        session.patientAccountId,
        SessionRevokedReason.TOKEN_REUSE_DETECTED,
      );
      throw new SessionRevokedError();
    }

    return runInTransaction(async () => {
      if (session.jti !== claims.jti) {
        await this.sessions.revokeAllForAccount(
          session.patientAccountId,
          SessionRevokedReason.TOKEN_REUSE_DETECTED,
        );
        throw new SessionRevokedError();
      }

      const newJti = crypto.randomUUID();
      const tokenPayload = {
        type: "patient" as const,
        tokenType: "refresh" as const,
        tenantId: claims.tenantId,
        patientAccountId: claims.patientAccountId,
        patientId: claims.patientId,
        jti: newJti,
      };

      const refreshToken = this.tokens.signRefresh(tokenPayload);
      const accessToken = this.tokens.signAccess(tokenPayload);

      await this.sessions.rotate({
        sessionId: session.id,
        newJti,
        newTokenHash: hashToken(refreshToken),
        newExpiresAt: this.tokens.getRefreshExpiry(),
      });

      return { accessToken, refreshToken };
    });
  }
}
