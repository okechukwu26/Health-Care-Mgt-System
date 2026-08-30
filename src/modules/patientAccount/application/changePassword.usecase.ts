import { BadRequestError } from "../../../errors";
import { PasswordHasher } from "../../auth";
import {
  InvalidCredentialsError,
  PatientAccountNotFoundError,
} from "../domain/patientAccount.errors";
import { PatientAccountRepository } from "../domain/patientAccount.repository";

export class ChangePasswordUsecase {
  constructor(
    private patientAccountRepo: PatientAccountRepository,
    private hasher: PasswordHasher,
  ) {}

  async execute(input: {
    patientAccountId: string;
    oldPassword: string;
    newPassword: string;
    tenantId: string;
  }) {
    const account = await this.patientAccountRepo.findById(
      input.patientAccountId,
      input.tenantId,
    );
    if (!account) {
      throw new PatientAccountNotFoundError();
    }

    if (!account.passwordHash) {
      throw new BadRequestError("This account have not setup a password");
    }
    const valid = await this.hasher.compare(
      input.oldPassword,
      account.passwordHash,
    );
    if (!valid) {
      throw new BadRequestError("incorrect password");
    }
    const hashPassword = await this.hasher.hash(input.newPassword);
    account.setPassword(hashPassword);
    await this.patientAccountRepo.changePassword(account);
  }
}
