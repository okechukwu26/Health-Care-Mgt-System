import { PatientAccountRepository } from "../domain/patientAccount.repository";
import { PatientAccountNotFoundError } from "../domain/patientAccount.errors";

export class GetPatientAccountUseCase {
  constructor(private accountRepo: PatientAccountRepository) {}

  async getByPatientId(patientId: string, tenantId: string) {
    const account = await this.accountRepo.findByPatientId(patientId, tenantId);
    if (!account) throw new PatientAccountNotFoundError(patientId);
    return this.toSafeView(account.toProps());
  }

  async getById(id: string, tenantId: string) {
    const account = await this.accountRepo.findById(id, tenantId);
    if (!account) throw new PatientAccountNotFoundError(id);
    return this.toSafeView(account.toProps());
  }

  /** Strips passwordHash before returning to any HTTP caller. */
  private toSafeView(
    props: ReturnType<
      import("../domain/patientAccount.entity").PatientAccount["toProps"]
    >,
  ) {
    const { passwordHash, ...safe } = props;
    return safe;
  }
}
