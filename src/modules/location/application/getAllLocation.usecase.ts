import { BadRequestError } from "../../../errors";
import { LocationStatus, Prisma } from "../../../generated/prisma/client";
import { LocationRepository } from "../domain/location.repository";
export interface locationQuery {
  tenantId: string;
  page: number;
  limit: number;
  search: string;
  status: LocationStatus;
}
export class GetAllLocationsUseCase {
  constructor(private locationRepo: LocationRepository) {}

  async execute(payload: locationQuery) {
    const { page, limit, search, tenantId, status } = payload;
    const where: Prisma.LocationWhereInput = {
      tenantId,
      status: LocationStatus.ACTIVE,
    };
    if (search) {
      where.OR = [
        {
          name: {
            contains: search,
          },
        },
        {
          code: {
            contains: search,
          },
        },
      ];
    }
    if (status && status !== LocationStatus.ACTIVE) {
      where.status = {
        not: LocationStatus.ACTIVE,
      };
    }
    const select: Prisma.LocationSelect = {
      id: true,
      addressLine1: true,
      name: true,
      addressLine2: true,
      city: true,
      code: true,
      isOperational: true,
      state: true,
      tenant: {
        select: {
          name: true,
          id: true,
        },
      },
      status: true,
      country: true,
      postalCode: true,
      timezone: true,
      locationImages: true,
      type: true,
      phone: true,
      email: true,
      parentLocation: {
        select: {
          id: true,
          name: true,
          code: true,
          addressLine1: true,
          addressLine2: true,
        },
      },
      latitude: true,
      longitude: true,
      memberCreatedBy: {
        select: {
          user: {
            select: {
              firstName: true,
              lastName: true,
              email: true,
              id: true,
            },
          },
        },
      },
      _count: {
        select: {
          departments: true,
          staffProfiles: true,
        },
      },
    };
    if (!page || !limit) {
      return this.locationRepo.findAllLocationByTenantId(where, select);
    }

    return this.locationRepo.getAllPaginatedLocationByTenantId(
      Number(page),
      Number(limit),
      where,
      select,
    );
  }

  getLocations = async (id: string) => {
    return this.locationRepo.findLocations(id);
  };
}
