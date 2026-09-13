import { IBedOccupancyRepository } from "../domain/bedOccupancy.repository";
import { BedOccupancyNotFoundError } from "../domain/bedOccupancy.errors";

export class GetBedOccupancyUseCase {
  constructor(private readonly bedOccupancyRepo: IBedOccupancyRepository) {}

  async execute(occupancyId: string, tenantId: string) {
    const occupancy = await this.bedOccupancyRepo.findById(
      occupancyId,
      tenantId,
    );
    if (!occupancy) {
      throw new BedOccupancyNotFoundError();
    }
    return occupancy.toProps();
  }
}
