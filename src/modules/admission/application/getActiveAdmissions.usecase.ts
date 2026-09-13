import { IAdmissionRepository } from "../domain/admission.repository";

export class GetActiveAdmissionsUseCase {
  constructor(private readonly admissionRepo: IAdmissionRepository) {}

  async execute(tenantId: string, page = 1, limit = 10) {
    return await this.admissionRepo.findAll(
      tenantId,
      { status: "ADMITTED" },
      page,
      limit,
    );
  }
}
