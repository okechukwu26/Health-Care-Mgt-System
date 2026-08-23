import { OtpPurpose } from "../../../generated/prisma/enums";
import { OtpUser } from "./otp.userSnapshot";
export interface OtpProps {
    id: string;
    userId: string;
    purpose: OtpPurpose;
    codeHash: string;
    attempts: number;
    maxAttempts: number;
    createdAt: Date;
    updatedAt: Date;
    expiresAt: Date;
    consumedAt: Date | null;
    user: OtpUser | null;
}
export declare class Otp {
    private props;
    private constructor();
    static create(input: {
        userId: string;
        purpose: OtpPurpose;
        codeHash: string;
        expiryMinutes?: number;
        maxAttempts?: number;
    }): Otp;
    static reconstitute(props: OtpProps): Otp;
    get id(): string;
    get userId(): string;
    get purpose(): OtpPurpose;
    get codeHash(): string;
    get attempts(): number;
    get maxAttempts(): number;
    get isExpired(): boolean;
    get isConsumed(): boolean;
    get user(): OtpUser | null;
    get isLockedOut(): boolean;
    get isActive(): boolean;
    recordFailedAttempt(): void;
    consume(): void;
    toProps(): Readonly<OtpProps>;
}
//# sourceMappingURL=otp.entity.d.ts.map