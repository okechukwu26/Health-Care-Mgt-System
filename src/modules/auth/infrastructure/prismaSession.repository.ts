import { SessionRevokedReason } from "../../../generated/prisma/enums";
import { db, runInTransaction } from "../../../shared/kernel/prisma";
import { Session, SessionProps } from "../domain/session.entity";
import {
  SessionRepository,
  CreateSessionWithEvictionInput,
  RotateSessionInput,
} from "../domain/session.repository";

export class PrismaSessionRepository implements SessionRepository {
  async findById(id: string): Promise<Session | null> {
    const row = await db().session.findUnique({ where: { id } });
    return row ? this.toDomain(row) : null;
  }

  async findByJti(jti: string): Promise<Session | null> {
    const row = await db().session.findUnique({ where: { jti } });
    return row ? this.toDomain(row) : null;
  }

  async createWithEviction(
    input: CreateSessionWithEvictionInput,
  ): Promise<Session> {
    return runInTransaction(async () => {
      // db() resolves to the transaction's client here automatically,
      // via AsyncLocalStorage — no tx param needed.
      const activeSessions = await db().$queryRaw<{ id: string }[]>`
      SELECT id FROM \`Session\`
      WHERE \`userId\` = ${input.userId}
        AND \`membershipId\` = ${input.membershipId}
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

        await db().session.updateMany({
          where: { id: { in: toEvict.map((s) => s.id) } },
          data: { revokedAt: new Date(), revokedReason: "EVICTED_OLDEST" },
        });
      }

      const row = await db().session.create({
        data: {
          userId: input.userId,
          membershipId: input.membershipId,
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

  async rotate(input: RotateSessionInput): Promise<Session> {
    // No eviction check here — rotation replaces this session's own
    // token, it doesn't create a new slot, so the "max concurrent" count
    // is unaffected. Plain update is sufficient (no FOR UPDATE needed
    // since we're keying off a single known row, not counting a set).
    const row = await db().session.update({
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
    await db().session.update({
      where: { id: sessionId },
      data: { revokedAt: new Date(), revokedReason: reason },
    });
  }

  async revokeAllForUser(
    userId: string,
    membershipId: string,
    reason: SessionRevokedReason,
  ): Promise<void> {
    await db().session.updateMany({
      where: { userId, membershipId, revokedAt: null },
      data: { revokedAt: new Date(), revokedReason: reason },
    });
  }

  async touchLastUsed(sessionId: string): Promise<void> {
    await db().session.update({
      where: { id: sessionId },
      data: { lastUsedAt: new Date() },
    });
  }

  private toDomain(row: any): Session {
    const props: SessionProps = {
      id: row.id,
      jti: row.jti,
      currentTokenHash: row.currentTokenHash,
      userId: row.userId,
      membershipId: row.membershipId,
      userAgent: row.userAgent,
      ipAddress: row.ipAddress,
      createdAt: row.createdAt,
      lastUsedAt: row.lastUsedAt,
      expiresAt: row.expiresAt,
      revokedAt: row.revokedAt,
      revokedReason: row.revokedReason,
    };
    return Session.reconstitute(props);
  }
}
