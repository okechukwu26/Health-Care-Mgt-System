import { BadRequestError } from "../../../errors";
import { PatientAccountRepository } from "../domain/patientAccount.repository";
import { PatientAccountNotFoundError } from "../domain/patientAccount.errors";

export type AccountStatusAction =
  "suspend" | "reactivate" | "unlock" | "disable";

export interface UpdatePatientAccountStatusInput {
  accountId: string;
  tenantId: string;
  action?: AccountStatusAction;
  status?: "ACTIVE" | "PENDING" | "SUSPENDED" | "LOCKED" | "DISABLED";
}

export class UpdatePatientAccountStatusUsecase {
  constructor(private accountRepo: PatientAccountRepository) {}

  async execute(input: UpdatePatientAccountStatusInput) {
    const account = await this.accountRepo.findById(
      input.accountId,
      input.tenantId,
    );
    if (!account) throw new PatientAccountNotFoundError(input.accountId);

    let action = input.action;
    if (!action && input.status) {
      if (input.status === "ACTIVE") action = "reactivate";
      else if (input.status === "SUSPENDED") action = "suspend";
      else if (input.status === "DISABLED") action = "disable";
      else if (input.status === "LOCKED") action = "suspend";
      else action = "reactivate";
    }

    switch (action) {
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
