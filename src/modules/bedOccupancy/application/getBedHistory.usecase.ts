import { IBedOccupancyRepository } from "../domain/bedOccupancy.repository";
import { BedNotFoundError } from "../domain/bedOccupancy.errors";

export interface GetBedHistoryInput {
  tenantId: string;
  bedId: string;
  page?: number;
  limit?: number;
}

export class GetBedHistoryUseCase {
  constructor(private readonly bedOccupancyRepo: IBedOccupancyRepository) {}

  async execute(input: GetBedHistoryInput) {
    const bed = await this.bedOccupancyRepo.findBedById(
      input.bedId,
      input.tenantId,
    );
    if (!bed) {
      throw new BedNotFoundError();
    }

    const page = Math.max(1, Number(input.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(input.limit) || 10));

    const history = await this.bedOccupancyRepo.findHistoryByBedId(
      input.tenantId,
      input.bedId,
      page,
      limit,
    );

    return {
      bed,
      history,
    };
  }
}
