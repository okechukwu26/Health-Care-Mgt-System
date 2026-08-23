import { SessionRevokedReason } from "../../../generated/prisma/enums";
import { Session } from "../domain/session.entity";
import { SessionRepository, CreateSessionWithEvictionInput, RotateSessionInput } from "../domain/session.repository";
export declare class PrismaSessionRepository implements SessionRepository {
    findById(id: string): Promise<Session | null>;
    findByJti(jti: string): Promise<Session | null>;
    createWithEviction(input: CreateSessionWithEvictionInput): Promise<Session>;
    rotate(input: RotateSessionInput): Promise<Session>;
    revoke(sessionId: string, reason: SessionRevokedReason): Promise<void>;
    revokeAllForUser(userId: string, membershipId: string, reason: SessionRevokedReason): Promise<void>;
    touchLastUsed(sessionId: string): Promise<void>;
    private toDomain;
}
//# sourceMappingURL=prismaSession.repository.d.ts.map