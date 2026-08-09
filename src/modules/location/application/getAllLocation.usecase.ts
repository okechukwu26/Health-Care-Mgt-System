import { BadRequestError } from "../../../errors";
import { Prisma } from "../../../generated/prisma/client";
import { LocationRepository } from "../domain/location.repository";
export interface locationQuery {
  tenantId: string;
  page: number;
  limit: number;
  search: string;
}
export class GetAllLocationsUseCase {
  constructor(private locationRepo: LocationRepository) {}

  async execute(payload: locationQuery) {
    const { page, limit, search, tenantId } = payload;
    const where: Prisma.LocationWhereInput = {
      tenantId,
    };
    if (search) {
      where.OR = [
        {
          name: {
            contains: search,
          },
        },
      ];
    }
    const select: Prisma.LocationSelect = {
      id: true,
      addressLine1: true,
      addressLine2: true,
      city: true,
      code: true,
      isOperational: true,
    };

    return this.locationRepo.findAllLocationByTenantId(
      Number(page),
      Number(limit),
      where,
      select,
    );
  }
}
