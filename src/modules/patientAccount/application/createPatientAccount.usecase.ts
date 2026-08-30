import { passwordHasher } from "./../../auth/index";
import { BadRequestError } from "../../../errors";
import { PatientAccount } from "../domain/patientAccount.entity";
import { PatientAccountRepository } from "../domain/patientAccount.repository";
import {
  DuplicatePatientAccountEmailError,
  PatientAccountAlreadyExistsError,
} from "../domain/patientAccount.errors";
import { PasswordHasher } from "../../auth/domain/passwordHasher";
import { PatientRepository } from "../../patient/domain/patient.repository";
import { generateSecurePassword } from "../../../util/generatePassword";
import { runWithTenantContext } from "../../../shared/kernel/tenantContext";
import { eventBus } from "../../../shared/kernel/eventBus";
import { config } from "node:process";
import { configs } from "../../../config/app.config";

export interface CreatePatientAccountInput {
  tenantId: string;
  patientId: string;
  email: string;
  tenantName: string;
}

export class CreatePatientAccountUsecase {
  constructor(
    private accountRepo: PatientAccountRepository,
    private patientRepo: PatientRepository,
    private hasher: PasswordHasher,
  ) {}

  async execute(input: CreatePatientAccountInput) {
    const patient = await this.patientRepo.findById(
      input.patientId,
      input.tenantId,
    );
    if (!patient) {
      throw new BadRequestError("Patient not found");
    }

    const existing = await this.accountRepo.findByPatientId(
      input.patientId,
      input.tenantId,
    );
    if (existing) {
      throw new PatientAccountAlreadyExistsError(
        `${patient.firstName} ${patient.lastName}`,
      );
    }

    if (input.email) {
      const emailTaken = await this.accountRepo.findByEmail(
        input.email,
        input.tenantId,
      );
      if (emailTaken) {
        throw new DuplicatePatientAccountEmailError(input.email);
      }
    }
    const password = generateSecurePassword(8);
    const hashedPassword = await this.hasher.hash(password);

    const account = PatientAccount.create({
      patientId: input.patientId,
      tenantId: input.tenantId,
      email: input.email,
      passwordHasher: hashedPassword,
    });

    await this.accountRepo.save(account);
    await runWithTenantContext({ tenantId: input.tenantId }, async () => {
      console.log("event started");
      eventBus.emit("patientAccount.created", {
        firstName: patient.firstName,
        lastName: patient.lastName,
        email: input.email,
        temporaryPassword: password,
        tenantName: input.tenantName,
        loginUrl: configs.APP_URL,
      });
    });
  }
}
