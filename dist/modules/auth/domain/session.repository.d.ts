import { SessionRevokedReason } from "../../../generated/prisma/enums";
import { Session } from "./session.entity";
export interface CreateSessionWithEvictionInput {
    userId: string;
    membershipId: string;
    jti: string;
    currentTokenHash: string;
    expiresAt: Date;
    userAgent?: string;
    ipAddress?: string;
    maxConcurrent: number;
}
export interface RotateSessionInput {
    sessionId: string;
    newJti: string;
    newTokenHash: string;
    newExpiresAt: Date;
}
export interface SessionRepository {
    findById(id: string): Promise<Session | null>;
    findByJti(jti: string): Promise<Session | null>;
    /**
     * Creates a new session, evicting the oldest active session for this
     * (userId, tenantId) first if the user is already at maxConcurrent.
     * Runs under row locking to prevent a race between concurrent logins.
     */
    createWithEviction(input: CreateSessionWithEvictionInput): Promise<Session>;
    /**
     * Rotates a refresh token: same session row, new jti + new tokenHash,
     * new expiry. Used on every refresh so a stolen-and-reused old token
     * can be detected (its hash won't match currentTokenHash anymore).
     */
    rotate(input: RotateSessionInput): Promise<Session>;
    revoke(sessionId: string, reason: SessionRevokedReason): Promise<void>;
    /**
     * Revokes every active session for a user+tenant. Used when token
     * reuse is detected — the whole session family is compromised, not
     * just the one presented token.
     */
    revokeAllForUser(userId: string, membershipId: string, reason: SessionRevokedReason): Promise<void>;
    touchLastUsed(sessionId: string): Promise<void>;
}
//# sourceMappingURL=session.repository.d.ts.map