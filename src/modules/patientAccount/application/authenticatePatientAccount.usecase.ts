import { PatientAccountRepository } from "../domain/patientAccount.repository";
import { InvalidCredentialsError } from "../domain/patientAccount.errors";
import { PasswordHasher } from "../../auth/domain/passwordHasher";
import { PatientTokenService } from "../domain/patientTokenService";
import { PatientSessionRepository } from "../domain/patientSession.repository";
import { hashToken } from "../../../shared/kernel/hashToken";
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
      currentTokenHash: hashToken(accessToken),
      expiresAt: new Date(Date.now() + SESSION_TTL_DAYS * 24 * 60 * 60 * 1000),
      maxConcurrent: MAX_CONCURRENT_SESSIONS,
    });

    return {
      accessToken,
      refreshToken,
      account: this.toPublicProps(savedAccount),
    };
  }

  private toPublicProps(
    account: PatientAccount,
  ): Omit<PatientAccountProps, "passwordHash"> {
    const { passwordHash: _, ...rest } = account.toProps();
    return rest;
  }
}
