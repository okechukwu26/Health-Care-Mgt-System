import { SessionRevokedReason } from "../../../generated/prisma/enums";
import { db, runInTransaction } from "../../../shared/kernel/prisma";
import {
  PatientSession,
  PatientSessionProps,
} from "../domain/patientSession.entity";
import {
  CreatePatientSessionWithEvictionInput,
  PatientSessionRepository,
  RotatePatientSessionInput,
} from "../domain/patientSession.repository";

export class PrismaPatientSessionRepository implements PatientSessionRepository {
  async findById(id: string): Promise<PatientSession | null> {
    const row = await db().patientSession.findUnique({ where: { id } });
    return row ? this.toDomain(row) : null;
  }

  async findByJti(jti: string): Promise<PatientSession | null> {
    const row = await db().patientSession.findUnique({ where: { jti } });
    return row ? this.toDomain(row) : null;
  }

  async createWithEviction(
    input: CreatePatientSessionWithEvictionInput,
  ): Promise<PatientSession> {
    return runInTransaction(async () => {
      const activeSessions = await db().$queryRaw<{ id: string }[]>`
        SELECT id FROM \`PatientSession\`
        WHERE \`patientAccountId\` = ${input.patientAccountId}
          AND \`revokedAt\` IS NULL
          AND \`expiresAt\` > NOW()
        ORDER BY \`lastUsedAt\` ASC
        FOR UPDATE
      `;

      if (activeSessions.length >= input.maxConcurrent) {
        const toEvict = activeSessions.slice(
          0,
          activeSessions.length - input.maxConcurrent + 1,
        );

        await db().patientSession.deleteMany({
          where: { id: { in: toEvict.map((s) => s.id) } },
        });
      }

      const row = await db().patientSession.create({
        data: {
          patientAccountId: input.patientAccountId,
          jti: input.jti,
          currentTokenHash: input.currentTokenHash,
          expiresAt: input.expiresAt,
          userAgent: input.userAgent ?? null,
          ipAddress: input.ipAddress ?? null,
        },
      });

      return this.toDomain(row);
    });
  }

  async rotate(input: RotatePatientSessionInput): Promise<PatientSession> {
    const row = await db().patientSession.update({
      where: { id: input.sessionId },
      data: {
        jti: input.newJti,
        currentTokenHash: input.newTokenHash,
        expiresAt: input.newExpiresAt,
        lastUsedAt: new Date(),
      },
    });
    return this.toDomain(row);
  }

  async revoke(sessionId: string, reason: SessionRevokedReason): Promise<void> {
    await db().patientSession.update({
      where: { id: sessionId },
      data: { revokedAt: new Date(), revokedReason: reason },
    });
  }

  async revokeAllForAccount(
    patientAccountId: string,
    reason: SessionRevokedReason,
  ): Promise<void> {
    await db().patientSession.updateMany({
      where: { patientAccountId, revokedAt: null },
      data: { revokedAt: new Date(), revokedReason: reason },
    });
  }

  async touchLastUsed(sessionId: string): Promise<void> {
    await db().patientSession.update({
      where: { id: sessionId },
      data: { lastUsedAt: new Date() },
    });
  }

  private toDomain(row: any): PatientSession {
    const props: PatientSessionProps = {
      id: row.id,
      jti: row.jti,
      currentTokenHash: row.currentTokenHash,
      patientAccountId: row.patientAccountId,
      userAgent: row.userAgent,
      ipAddress: row.ipAddress,
      createdAt: row.createdAt,
      lastUsedAt: row.lastUsedAt,
      expiresAt: row.expiresAt,
      revokedAt: row.revokedAt,
      revokedReason: row.revokedReason,
    };
    return PatientSession.reconstitute(props);
  }
}
