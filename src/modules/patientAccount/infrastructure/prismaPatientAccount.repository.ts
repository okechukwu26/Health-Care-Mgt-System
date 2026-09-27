import { Patient, Prisma } from "../../../generated/prisma/client";
import { db } from "../../../shared/kernel/prisma";
import { paginate, PaginatedResult } from "../../../shared/pagination";
import {
  PatientAccount,
  PatientAccountProps,
} from "../domain/patientAccount.entity";
import { PatientAccountRepository } from "../domain/patientAccount.repository";

export class PrismaPatientAccountRepository implements PatientAccountRepository {
  async save(account: PatientAccount): Promise<PatientAccount> {
    const props = account.toProps();

    const row = await db().patientAccount.upsert({
      where: { id: props.id },
      create: {
        id: props.id,
        patientId: props.patientId,
        tenantId: props.tenantId,
        status: props.status,
        failedLoginAttempts: props.failedLoginAttempts,
        registeredByMembershipId: props.registeredByMembershipId!,
        ...(props.email !== undefined && { email: props.email }),
        ...(props.passwordHash !== undefined && {
          passwordHash: props.passwordHash,
        }),
        ...(props.emailVerifiedAt !== undefined && {
          emailVerifiedAt: props.emailVerifiedAt,
        }),
        ...(props.lastLoginAt !== undefined && {
          lastLoginAt: props.lastLoginAt,
        }),
        ...(props.lockedUntil !== undefined && {
          lockedUntil: props.lockedUntil,
        }),
      },
      update: {
        status: props.status,
        failedLoginAttempts: props.failedLoginAttempts,
        ...(props.email !== undefined && { email: props.email }),
        ...(props.passwordHash !== undefined && {
          passwordHash: props.passwordHash,
        }),
        emailVerifiedAt: props.emailVerifiedAt ?? null,
        lastLoginAt: props.lastLoginAt ?? null,
        lockedUntil: props.lockedUntil ?? null,
        deletedAt: props.deletedAt ?? null,
      },
    });

    return this.toDomain(row);
  }

  async findById(id: string, tenantId: string): Promise<PatientAccount | null> {
    const row = await db().patientAccount.findFirst({
      where: { id, tenantId },
    });
    return row ? this.toDomain(row) : null;
  }

  async findByPatientId(
    patientId: string,
    tenantId: string,
  ): Promise<PatientAccount | null> {
    const row = await db().patientAccount.findFirst({
      where: { patientId, tenantId },
    });
    return row ? this.toDomain(row) : null;
  }

  async findByEmail(
    email: string,
    tenantId: string,
  ): Promise<PatientAccount | null> {
    const row = await db().patientAccount.findFirst({
      where: { email, tenantId },
    });
    return row ? this.toDomain(row) : null;
  }
  async changePassword(account: PatientAccount) {
    await db().patientAccount.update({
      where: {
        id: account.id,
      },
      data: {
        hasChangePassword: true,
        passwordHash: account.passwordHash!,
      },
    });
  }
  async getPaginatedPatientAccount(
    page: number,
    limit: number,
    where: Prisma.PatientAccountWhereInput,
    select: Prisma.PatientAccountSelect,
  ): Promise<PaginatedResult<PatientAccount[] | []>> {
    return paginate("patientAccount", {
      page,
      limit,
      where,
      select,
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  private toDomain(row: any): PatientAccount {
    const props: PatientAccountProps = {
      id: row.id,
      patientId: row.patientId,
      tenantId: row.tenantId,
      email: row.email ?? undefined,
      passwordHash: row.passwordHash ?? undefined,
      status: row.status,
      emailVerifiedAt: row.emailVerifiedAt ?? undefined,
      lastLoginAt: row.lastLoginAt ?? undefined,
      failedLoginAttempts: row.failedLoginAttempts,
      lockedUntil: row.lockedUntil ?? undefined,
      deletedAt: row.deletedAt ?? null,
      registeredByMembershipId: row?.registeredByMembershipId,
      registeredByMembership: row?.registeredByMembership,
      hasChangePassword: row?.hasChangePassword,
    };

    return PatientAccount.reconstitute(props);
  }
}
