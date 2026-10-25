import { PatientAccountRepository } from "../domain/patientAccount.repository";
import { InvalidCredentialsError } from "../domain/patientAccount.errors";
import { PasswordHasher } from "../../auth/domain/passwordHasher";
import { PatientTokenService } from "../domain/patientTokenService";
import { PatientSessionRepository } from "../domain/patientSession.repository";
import { hashToken } from "../../../shared/kernel/hashToken";
import { db } from "../../../shared/kernel/prisma";
import {
  PatientAccount,
  PatientAccountProps,
} from "../domain/patientAccount.entity";

export interface AuthenticatePatientAccountInput {
  tenantId: string;
  email: string;
  password: string;
}

export interface AuthenticatePatientAccountResult {
  accessToken: string;
  refreshToken: string;
  account: Omit<PatientAccountProps, "passwordHash">;
  patient: {
    id: string;
    medicalRecordNo: string;
    firstName: string;
    lastName: string;
    email: string | null;
    phone: string | null;
    tenantId: string;
    bloodGroup: string | null;
    genotype: string | null;
    status: string;
  };
  tenant: { id: string; name: string; defaultCurrency: string };
}

const SESSION_TTL_DAYS = 30;
const MAX_CONCURRENT_SESSIONS = 2;

export class AuthenticatePatientAccountUsecase {
  constructor(
    private accountRepo: PatientAccountRepository,
    private hasher: PasswordHasher,
    private tokens: PatientTokenService,
    private sessions: PatientSessionRepository,
  ) {}

  async execute(
    input: AuthenticatePatientAccountInput,
  ): Promise<AuthenticatePatientAccountResult> {
    const account = await this.accountRepo.findByEmail(
      input.email,
      input.tenantId,
    );

    if (!account || !account.passwordHash) {
      throw new InvalidCredentialsError();
    }

    account.assertLoginAllowed();

    const valid = await this.hasher.compare(
      input.password,
      account.passwordHash,
    );

    if (!valid) {
      account.recordFailedLogin();
      await this.accountRepo.save(account);
      throw new InvalidCredentialsError();
    }

    account.recordSuccessfulLogin();
    const savedAccount = await this.accountRepo.save(account);

    const jti = crypto.randomUUID();
    const tokenPayload = {
      type: "patient" as const,
      tokenType: "refresh" as const,
      tenantId: savedAccount.tenantId,
      patientAccountId: savedAccount.id,
      patientId: savedAccount.patientId,
      jti,
    };

    const accessToken = this.tokens.signAccess(tokenPayload);
    const refreshToken = this.tokens.signRefresh(tokenPayload);

    await this.sessions.createWithEviction({
      jti,
      patientAccountId: savedAccount.id,
      currentTokenHash: hashToken(refreshToken),
      expiresAt: new Date(Date.now() + SESSION_TTL_DAYS * 24 * 60 * 60 * 1000),
      maxConcurrent: MAX_CONCURRENT_SESSIONS,
    });

    const patient = await db().patient.findFirst({
      where: { id: savedAccount.patientId, tenantId: savedAccount.tenantId, deletedAt: null },
      select: {
        id: true, medicalRecordNo: true, firstName: true, lastName: true,
        email: true, phone: true, tenantId: true, bloodGroup: true, genotype: true, status: true,
      },
    });
    const tenant = await db().tenant.findUnique({
      where: { id: savedAccount.tenantId },
      select: { id: true, name: true, defaultCurrency: true },
    });
    if (!patient || !tenant) throw new InvalidCredentialsError();

    return {
      accessToken,
      refreshToken,
      account: this.toPublicProps(savedAccount),
      patient,
      tenant,
    };
  }

  private toPublicProps(
    account: PatientAccount,
  ): Omit<PatientAccountProps, "passwordHash"> {
    const { passwordHash: _, ...rest } = account.toProps();
    return rest;
  }
}
