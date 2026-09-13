import { IBedOccupancyRepository, BedOccupancyFilters } from "../domain/bedOccupancy.repository";

export interface GetActiveOccupanciesInput extends BedOccupancyFilters {
  tenantId: string;
  page?: number | undefined;
  limit?: number | undefined;
}

export class GetActiveOccupanciesUseCase {
  constructor(private readonly bedOccupancyRepo: IBedOccupancyRepository) {}

  async execute(input: GetActiveOccupanciesInput) {
    const page = Math.max(1, Number(input.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(input.limit) || 10));

    const filters: BedOccupancyFilters = {
      status: input.status ?? "OCCUPIED",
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
