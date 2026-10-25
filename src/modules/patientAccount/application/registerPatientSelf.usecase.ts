import { db } from "../../../shared/kernel/prisma";
import { PasswordHasher } from "../../auth/domain/passwordHasher";
import { PatientTokenService } from "../domain/patientTokenService";
import { PatientSessionRepository } from "../domain/patientSession.repository";
import { generateMrn } from "../../patient/domain/mrn.generator";
import { hashToken } from "../../../shared/kernel/hashToken";
import { BadRequestError, NotFoundError } from "../../../errors";
import { Gender, PatientStatus } from "../../../generated/prisma/enums";

export interface RegisterPatientSelfInput {
  tenantId: string;
  firstName: string;
  lastName: string;
  otherNames?: string;
  email: string;
  password: string;
  dateOfBirth: string | Date;
  gender: Gender;
  phone?: string;
  address?: string;
  city?: string;
  stateProvince?: string;
  country?: string;
  bloodGroup?: string;
  genotype?: string;
}

const SESSION_TTL_DAYS = 30;
const MAX_CONCURRENT_SESSIONS = 2;

export class RegisterPatientSelfUseCase {
  constructor(
    private hasher: PasswordHasher,
    private tokens: PatientTokenService,
    private sessions: PatientSessionRepository,
  ) {}

  async execute(input: RegisterPatientSelfInput) {
    // 1. Verify tenant exists
    const tenant = await db().tenant.findUnique({
      where: { id: input.tenantId },
    });
    if (!tenant || tenant.status === "CLOSED") {
      throw new NotFoundError("Selected healthcare organization not found or inactive");
    }

    // 2. Check duplicate email for patient account in tenant
    const existingAccount = await db().patientAccount.findFirst({
      where: {
        tenantId: input.tenantId,
        email: input.email.toLowerCase().trim(),
      },
    });
    if (existingAccount) {
      throw new BadRequestError("A patient portal account already exists with this email address");
    }

    // 3. Find primary/default location for the tenant if any exists
    const primaryLocation = await db().location.findFirst({
      where: { tenantId: input.tenantId },
    });

    // 4. Generate Medical Record Number
    const mrn = await generateMrn(input.tenantId);

    // 5. Hash password
    const hashedPassword = await this.hasher.hash(input.password);

    // 6. Create Patient record
    const patient = await db().patient.create({
      data: {
        tenantId: input.tenantId,
        medicalRecordNo: mrn,
        firstName: input.firstName.trim(),
        lastName: input.lastName.trim(),
        otherNames: input.otherNames?.trim() || null,
        email: input.email.toLowerCase().trim(),
        dateOfBirth: new Date(input.dateOfBirth),
        gender: input.gender,
        phone: input.phone?.trim() || null,
        address: input.address?.trim() || null,
        city: input.city?.trim() || null,
        stateProvince: input.stateProvince?.trim() || null,
        country: input.country?.trim() || "Nigeria",
        bloodGroup: input.bloodGroup?.trim() || null,
        genotype: input.genotype?.trim() || null,
        primaryLocationId: primaryLocation?.id || null,
        status: PatientStatus.ACTIVE,
      },
    });

    // 7. Create Patient Account
    const account = await db().patientAccount.create({
      data: {
        patientId: patient.id,
        tenantId: input.tenantId,
        email: input.email.toLowerCase().trim(),
        passwordHash: hashedPassword,
        status: "ACTIVE",
      },
    });

    // 8. Generate auth session & JWT tokens
    const jti = crypto.randomUUID();
    const tokenPayload = {
      type: "patient" as const,
      tokenType: "refresh" as const,
      tenantId: account.tenantId,
      patientAccountId: account.id,
      patientId: account.patientId,
      jti,
    };

    const accessToken = this.tokens.signAccess(tokenPayload);
    const refreshToken = this.tokens.signRefresh(tokenPayload);

    await this.sessions.createWithEviction({
      jti,
      patientAccountId: account.id,
      currentTokenHash: hashToken(refreshToken),
      expiresAt: new Date(Date.now() + SESSION_TTL_DAYS * 24 * 60 * 60 * 1000),
      maxConcurrent: MAX_CONCURRENT_SESSIONS,
    });

    return {
      accessToken,
      refreshToken,
      patient: {
        id: patient.id,
        medicalRecordNo: patient.medicalRecordNo,
        firstName: patient.firstName,
        lastName: patient.lastName,
        email: patient.email,
        phone: patient.phone,
        tenantId: patient.tenantId,
        tenantName: tenant.name,
      },
      account: {
        id: account.id,
        email: account.email,
        status: account.status,
      },
    };
  }
}
