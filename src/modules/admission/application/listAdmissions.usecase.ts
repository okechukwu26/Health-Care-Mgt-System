import { IAdmissionRepository, AdmissionFilters } from "../domain/admission.repository";

export interface ListAdmissionsInput extends AdmissionFilters {
  tenantId: string;
  page?: number | undefined;
  limit?: number | undefined;
}

export class ListAdmissionsUseCase {
  constructor(private readonly admissionRepo: IAdmissionRepository) {}

  async execute(input: ListAdmissionsInput) {
    const page = Math.max(1, Number(input.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(input.limit) || 10));

    const filters: AdmissionFilters = {
      status: input.status,
      patientId: input.patientId,
      bedId: input.bedId,
      wardId: input.wardId,
      locationId: input.locationId,
      clinicianId: input.clinicianId,
      search: input.search,
      admittedFrom: input.admittedFrom,
      admittedTo: input.admittedTo,
    };

    return await this.admissionRepo.findAll(
      input.tenantId,
      filters,
      page,
      limit,
    );
  }
}
