import { IAdmissionRepository } from "../domain/admission.repository";
import { AdmissionNotFoundError } from "../domain/admission.errors";

export class GetAdmissionUseCase {
  constructor(private readonly admissionRepo: IAdmissionRepository) {}

  async execute(id: string, tenantId: string) {
    const admission = await this.admissionRepo.findById(id, tenantId);
    if (!admission) {
      throw new AdmissionNotFoundError();
    }
    return admission.toProps();
  }
}
