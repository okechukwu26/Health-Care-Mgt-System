import { BadRequestError } from "../../../errors";
import { PatientAccountRepository } from "../domain/patientAccount.repository";
import { PatientAccountNotFoundError } from "../domain/patientAccount.errors";

export type AccountStatusAction =
  "suspend" | "reactivate" | "unlock" | "disable";

export interface UpdatePatientAccountStatusInput {
  accountId: string;
  tenantId: string;
  action: AccountStatusAction;
}

export class UpdatePatientAccountStatusUsecase {
  constructor(private accountRepo: PatientAccountRepository) {}

  async execute(input: UpdatePatientAccountStatusInput) {
    const account = await this.accountRepo.findById(
      input.accountId,
      input.tenantId,
    );
    if (!account) throw new PatientAccountNotFoundError(input.accountId);

    switch (input.action) {
      case "suspend":
        account.suspend();
        break;
      case "reactivate":
        account.reactivate();
        break;
      case "unlock":
        account.unlock();
        break;
      case "disable":
        account.disable();
        break;
      default:
        throw new BadRequestError("Unknown account status action");
    }

    return this.accountRepo.save(account);
  }
}
