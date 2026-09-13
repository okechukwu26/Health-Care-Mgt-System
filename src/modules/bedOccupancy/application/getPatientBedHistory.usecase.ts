import { IBedOccupancyRepository } from "../domain/bedOccupancy.repository";

export interface GetPatientBedHistoryInput {
  tenantId: string;
  patientId: string;
  page?: number;
  limit?: number;
}

export class GetPatientBedHistoryUseCase {
  constructor(private readonly bedOccupancyRepo: IBedOccupancyRepository) {}

  async execute(input: GetPatientBedHistoryInput) {
    const page = Math.max(1, Number(input.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(input.limit) || 10));

    return await this.bedOccupancyRepo.findHistoryByPatientId(
      input.tenantId,
      input.patientId,
      page,
      limit,
    );
  }
}
