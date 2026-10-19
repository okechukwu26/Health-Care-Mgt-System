// src/modules/bedOccupancy/application/getBedOccupancyHistory.usecase.ts
import {
  IBedOccupancyRepository,
  BedOccupancyFilters,
} from "../domain/bedOccupancy.repository";

export interface GetBedOccupancyHistoryInput extends BedOccupancyFilters {
  tenantId: string;
  page?: number | undefined;
  limit?: number | undefined;
}

export class GetBedOccupancyHistoryUseCase {
  constructor(private readonly bedOccupancyRepo: IBedOccupancyRepository) {}

  async execute(input: GetBedOccupancyHistoryInput) {
    const page = Math.max(1, Number(input.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(input.limit) || 10));

    const filters: BedOccupancyFilters = {
      status: input.status,
      bedId: input.bedId,
      patientId: input.patientId,
      wardId: input.wardId,
      roomId: input.roomId,
      locationId: input.locationId,
      search: input.search,
      startDate: input.startDate,
      endDate: input.endDate,
    };

    return await this.bedOccupancyRepo.findAllOccupancies(
      input.tenantId,
      filters,
      page,
      limit,
    );
  }
}
