import { db } from "../../../shared/kernel/prisma";
import { Otp, OtpProps } from "../domain/otp.entity";
import { OtpRepository } from "../domain/otp.repository";
import { OtpUser } from "../domain/otp.userSnapshot";

export class PrismaOtpRepository implements OtpRepository {
  async findByUserId(userId: string): Promise<Otp | null> {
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
  async findByHashCode(codeHash: string): Promise<Otp | null> {
    const otp = await db().otp.findFirst({
      where: {
        codeHash,
      },
    });
    return otp ? this.toDomain(otp) : null;
  }

  async save(otp: Otp): Promise<void> {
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

  private toDomain(row: any): Otp {
    const props: OtpProps = {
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
  private toUserSnapshot(row: any): OtpUser | null {
    if (!row) return null;
    return {
      id: row.id,
      firstName: row.firstName,
      lastName: row.lastName,
      email: row.email,
    };
  }
}
