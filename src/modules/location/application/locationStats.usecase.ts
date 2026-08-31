import { LocationRepository } from "../domain/location.repository";

export class LocationStatsUsecase {
  constructor(private locationRepo: LocationRepository) {}

  async execute(tenantId: string) {
    return this.locationRepo.getLocationStats(tenantId);
  }
}
