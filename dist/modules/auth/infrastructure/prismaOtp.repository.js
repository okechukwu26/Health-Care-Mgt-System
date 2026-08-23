import { db } from "../../../shared/kernel/prisma";
import { Otp } from "../domain/otp.entity";
export class PrismaOtpRepository {
    async findByUserId(userId) {
        const row = await db().otp.findUnique({
            where: { userId },
            include: {
                user: {
                    select: { id: true, firstName: true, lastName: true, email: true },
                },
            },
        });
        return row ? this.toDomain(row) : null;
    }
    async findByHashCode(codeHash) {
        const otp = await db().otp.findFirst({
            where: {
                codeHash,
            },
        });
        return otp ? this.toDomain(otp) : null;
    }
    async save(otp) {
        const props = otp.toProps();
        await db().otp.upsert({
            where: { userId: props.userId },
            create: {
                id: props.id,
                userId: props.userId,
                purpose: props.purpose,
                codeHash: props.codeHash,
                attempts: props.attempts,
                maxAttempts: props.maxAttempts,
                expiresAt: props.expiresAt,
            },
            update: {
                // A fresh request fully replaces purpose/codeHash/expiresAt/attempts
                // — this is the "overwrite" behavior the 1:1 relation implies.
                purpose: props.purpose,
                codeHash: props.codeHash,
                attempts: props.attempts,
                maxAttempts: props.maxAttempts,
                expiresAt: props.expiresAt,
                consumedAt: props.consumedAt,
            },
        });
    }
    toDomain(row) {
        const props = {
            id: row.id,
            userId: row.userId,
            purpose: row.purpose,
            codeHash: row.codeHash,
            attempts: row.attempts,
            maxAttempts: row.maxAttempts,
            createdAt: row.createdAt,
            updatedAt: row.updatedAt,
            expiresAt: row.expiresAt,
            consumedAt: row.consumedAt,
            user: this.toUserSnapshot(row.user),
        };
        return Otp.reconstitute(props);
    }
    toUserSnapshot(row) {
        if (!row)
            return null;
        return {
            id: row.id,
            firstName: row.firstName,
            lastName: row.lastName,
            email: row.email,
        };
    }
}
//# sourceMappingURL=prismaOtp.repository.js.map