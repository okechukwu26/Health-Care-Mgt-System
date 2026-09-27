import { PatientAccountStatus } from "../../../generated/prisma/enums";
import { db } from "../../../shared/kernel/prisma";
import { PasswordHasher } from "../../auth/domain/passwordHasher";
import { InvalidCredentialsError } from "../domain/patientAccount.errors";

export interface IdentifyPatientAccountInput {
  email: string;
  password: string;
}

export interface PatientTenantSummary {
  tenantId: string;
  tenantName: string;
  tenantSlug: string;
  tenantLogoUrl: string | null;
  patientName: string;
  medicalRecordNo: string;
}

/**
 * Verifies a patient's credential once and returns only organizations where
 * they have an active portal account using that credential. The selected
 * tenant still performs the normal login and session issuance afterward.
 */
export class IdentifyPatientAccountUsecase {
  constructor(private hasher: PasswordHasher) {}

  async execute(input: IdentifyPatientAccountInput): Promise<{
    tenants: PatientTenantSummary[];
  }> {
    const accounts = await db().patientAccount.findMany({
      where: {
        email: input.email.trim().toLowerCase(),
        status: {
          in:[PatientAccountStatus.ACTIVE, PatientAccountStatus.PENDING]
        },
        deletedAt: null,
        passwordHash: { not: null },
        tenant: { status: "ACTIVE", deletedAt: null },
      },
      select: {
        passwordHash: true,
        tenantId: true,
        tenant: { select: { name: true, slug: true, logoUrl: true } },
        patient: {
          select: { firstName: true, lastName: true, medicalRecordNo: true },
        },
      },
      orderBy: { tenant: { name: "asc" } },
    });
    console.log(accounts);
    const verified = await Promise.all(
      accounts.map(async (account) => ({
        account,
        matches: account.passwordHash
          ? await this.hasher.compare(input.password, account.passwordHash)
          : false,
      })),
    );
    const matches = verified.filter(({ matches }) => matches);
    if (matches.length === 0) throw new InvalidCredentialsError();

    return {
      tenants: matches.map(({ account }) => ({
        tenantId: account.tenantId,
        tenantName: account.tenant.name,
        tenantSlug: account.tenant.slug,
        tenantLogoUrl: account.tenant.logoUrl,
        patientName:
          `${account.patient.firstName} ${account.patient.lastName}`.trim(),
        medicalRecordNo: account.patient.medicalRecordNo,
      })),
    };
  }
}
