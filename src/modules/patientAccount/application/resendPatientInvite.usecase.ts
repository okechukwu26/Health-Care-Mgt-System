import { configs } from "../../../config/app.config";
import { BadRequestError } from "../../../errors";
import { eventBus } from "../../../shared/kernel/eventBus";
import { runWithTenantContext } from "../../../shared/kernel/tenantContext";
import { generateSecurePassword } from "../../../util/generatePassword";
import { PasswordHasher } from "../../auth";
import { PatientNotFoundError } from "../../patient/domain/patient.errors";
import { PatientRepository } from "../../patient/domain/patient.repository";
import { PatientAccountNotFoundError } from "../domain/patientAccount.errors";
import { PatientAccountRepository } from "../domain/patientAccount.repository";

interface ResendInviteInput {
  accountId: string;
  tenantId: string;
  tenantName: string;
}

export class ResendPatientInviteUsecase {
  constructor(
    private hasher: PasswordHasher,
    private patientRepo: PatientRepository,
    private patientAccountRepo: PatientAccountRepository,
  ) {}

  async execute(input: ResendInviteInput) {
    const { accountId, tenantId, tenantName } = input;
    const account = await this.patientAccountRepo.findById(accountId, tenantId);
    if (!account) {
      throw new PatientAccountNotFoundError();
    }

    const patient = await this.patientRepo.findById(account.patientId, tenantId);
    if (!patient) {
      throw new PatientNotFoundError();
    }

    // Generate fresh temporary password and set on account
    const password = generateSecurePassword(6);
    const hashed = await this.hasher.hash(password);
    account.setPassword(hashed);

    await this.patientAccountRepo.save(account);

    const email = account.email || patient.email;
    if (!email) {
      throw new BadRequestError(
        "Patient has no registered email address to send invitation to",
      );
    }

    await runWithTenantContext({ tenantId }, async () => {
      eventBus.emit("patientAccount.created", {
        email,
        temporaryPassword: password,
        firstName: patient.firstName,
        lastName: patient.lastName,
        loginUrl: configs.APP_URL,
        tenantName,
      });
    });

    return {
      success: true,
      email,
      message: `Portal invitation resent to ${email}`,
    };
  }
}
