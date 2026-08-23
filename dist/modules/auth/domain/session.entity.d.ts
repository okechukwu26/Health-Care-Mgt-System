import { SessionRevokedReason } from "../../../generated/prisma/enums";
export interface SessionProps {
    id: string;
    jti: string;
    currentTokenHash: string;
    userId: string;
    membershipId: string;
    userAgent?: string | null;
    ipAddress?: string | null;
    createdAt: Date;
    lastUsedAt: Date;
    expiresAt: Date;
    revokedAt?: Date | null;
    revokedReason: SessionRevokedReason | null;
}
export declare class Session {
    private props;
    private constructor();
    static reconstitute(props: SessionProps): Session;
    isValid(now: Date): boolean;
    matchesTokenHash(hash: string): boolean;
    get id(): string;
    get jti(): string;
    get userId(): string;
    get membershipId(): string;
    get currentTokenHash(): string;
    get isActive(): boolean;
    get revokedReason(): SessionRevokedReason | null;
    toProps(): SessionProps;
}
//# sourceMappingURL=session.entity.d.ts.map