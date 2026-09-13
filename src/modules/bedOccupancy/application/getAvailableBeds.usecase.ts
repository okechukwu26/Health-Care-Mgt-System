import { IBedOccupancyRepository } from "../domain/bedOccupancy.repository";

export interface GetAvailableBedsInput {
  tenantId: string;
  wardId?: string | undefined;
  roomId?: string | undefined;
  locationId?: string | undefined;
  bedType?: string | undefined;
  search?: string | undefined;
}

export class GetAvailableBedsUseCase {
  constructor(private readonly bedOccupancyRepo: IBedOccupancyRepository) {}

  async execute(input: GetAvailableBedsInput) {
    return await this.bedOccupancyRepo.findAvailableBeds(input.tenantId, {
      wardId: input.wardId,
      roomId: input.roomId,
      locationId: input.locationId,
      bedType: input.bedType,
      search: input.search,
    });
  }
}
