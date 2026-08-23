import { db, runInTransaction } from "../../../shared/kernel/prisma";
import { Session } from "../domain/session.entity";
export class PrismaSessionRepository {
    async findById(id) {
        const row = await db().session.findUnique({ where: { id } });
        return row ? this.toDomain(row) : null;
    }
    async findByJti(jti) {
        const row = await db().session.findUnique({ where: { jti } });
        return row ? this.toDomain(row) : null;
    }
    async createWithEviction(input) {
        return runInTransaction(async () => {
            // db() resolves to the transaction's client here automatically,
            // via AsyncLocalStorage — no tx param needed.
            const activeSessions = await db().$queryRaw `
      SELECT id FROM \`Session\`
      WHERE \`userId\` = ${input.userId}
        AND \`membershipId\` = ${input.membershipId}
        AND \`revokedAt\` IS NULL
        AND \`expiresAt\` > NOW()
      ORDER BY \`lastUsedAt\` ASC
      FOR UPDATE
    `;
            if (activeSessions.length >= input.maxConcurrent) {
                const toEvict = activeSessions.slice(0, activeSessions.length - input.maxConcurrent + 1);
                await db().session.deleteMany({
                    where: { id: { in: toEvict.map((s) => s.id) } },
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
    async rotate(input) {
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
    async revoke(sessionId, reason) {
        await db().session.update({
            where: { id: sessionId },
            data: { revokedAt: new Date(), revokedReason: reason },
        });
    }
    async revokeAllForUser(userId, membershipId, reason) {
        await db().session.updateMany({
            where: { userId, membershipId, revokedAt: null },
            data: { revokedAt: new Date(), revokedReason: reason },
        });
    }
    async touchLastUsed(sessionId) {
        await db().session.update({
            where: { id: sessionId },
            data: { lastUsedAt: new Date() },
        });
    }
    toDomain(row) {
        const props = {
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
//# sourceMappingURL=prismaSession.repository.js.map