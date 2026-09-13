import { IBedOccupancyRepository } from "../domain/bedOccupancy.repository";

export interface GetBedOccupancyStatsInput {
  tenantId: string;
  locationId?: string | undefined;
  wardId?: string | undefined;
}

export class GetBedOccupancyStatsUseCase {
  constructor(private readonly bedOccupancyRepo: IBedOccupancyRepository) {}

  async execute(input: GetBedOccupancyStatsInput) {
    return await this.bedOccupancyRepo.getBedOccupancyStats(input.tenantId, {
      locationId: input.locationId,
      wardId: input.wardId,
    });
  }
}
