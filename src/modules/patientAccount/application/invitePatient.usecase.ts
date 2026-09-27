import { configs } from "../../../config/app.config";
import { eventBus } from "../../../shared/kernel/eventBus";
import { runWithTenantContext } from "../../../shared/kernel/tenantContext";
import { generateSecurePassword } from "../../../util/generatePassword";
import { PasswordHasher } from "../../auth";
import { PatientNotFoundError } from "../../patient/domain/patient.errors";
import { PatientRepository } from "../../patient/domain/patient.repository";
import { PatientAccount } from "../domain/patientAccount.entity";
import {
  DuplicatePatientAccountEmailError,
  PatientAccountNotFoundError,
} from "../domain/patientAccount.errors";
import { PatientAccountRepository } from "../domain/patientAccount.repository";
import { PatientSessionRepository } from "../domain/patientSession.repository";
import { PatientTokenService } from "../domain/patientTokenService";
interface Invite {
  email: string;
  patientId: string;
  tenantId: string;
  tenantName: string;
  membershipId: string;
}
export class InvitePatientUsecase {
  constructor(
    private hasher: PasswordHasher,
    private patientRepo: PatientRepository,
    private patientAccountRepo: PatientAccountRepository,
  ) {}

  async execute(invite: Invite) {
    const { patientId, email, tenantId, tenantName, membershipId } = invite;
    const patient = await this.patientRepo.findById(patientId, tenantId);
    if (!patient) {
      throw new PatientNotFoundError();
    }
    const account = await this.patientAccountRepo.findByEmail(email, tenantId);
    if (account) {
      throw new DuplicatePatientAccountEmailError(email);
    }
    const jti = crypto.randomUUID();
    const password = generateSecurePassword(6);
    const hashed = await this.hasher.hash(password);
    const createPatientAccount = PatientAccount.create({
      email,
      passwordHasher: hashed,
      patientId,
      tenantId,
      membershipId,
    });

    await this.patientAccountRepo.save(createPatientAccount);

    await runWithTenantContext({ tenantId: tenantId }, async () => {
      eventBus.emit("patientAccount.created", {
        email,
        temporaryPassword: password,
        firstName: patient.firstName,
        lastName: patient.lastName,
        loginUrl: configs.APP_URL,
        tenantName,
      });
    });
  }
}
