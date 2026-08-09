import { Prisma } from "../../../generated/prisma/client";
import { db } from "../../../shared/kernel/prisma";
import { paginate, PaginatedResult } from "../../../shared/pagination";
import { locationEntity, LocationProps } from "../domain/location.entity";
import { LocationRepository } from "../domain/location.repository";

export class PrismaLocationRepository implements LocationRepository {
  async findAllLocationByTenantId(
    page: number,
    limit: number,
    where: Prisma.LocationWhereInput,
    select: Prisma.LocationSelect,
  ): Promise<PaginatedResult<locationEntity[] | []>> {
    const data = await paginate("location", {
      page,
      limit,
      where,
      select,
      orderBy: {
        createdAt: "desc",
      },
    });

    const result = data.result.map((item) => this.toDomain(item));

    return data;
    // const rows = await db().location.findMany({
    //   where: {
    //     tenantId,
    //   },
    // });

    // return rows.map((row) => this.toDomain(row));
  }

  async findLocationById(
    locationId: string,
    tenantId: string,
  ): Promise<locationEntity | null> {
    const row = await db().location.findUnique({
      where: {
        id: locationId,
      },
    });

    if (!row) {
      return null;
    }

    return this.toDomain(row);
  }

  async save(location: locationEntity): Promise<locationEntity> {
    const row = await db().location.upsert({
      where: {
        id: location.id,
      },

      create: {
        id: location.id,
        tenantId: location.tenantId,
        code: location.code,
        name: location.name,
        type: location.type,
        memberCreatedById: location.membershipId,
        isOperational: location.isOperational,
        country: location.country,
        ...(location.parentLocationId && {
          parentLocationId: location.parentLocationId,
        }),
        ...(location.stateProvince !== undefined && {
          stateProvince: location.stateProvince,
        }),

        ...(location.city !== undefined && {
          city: location.city,
        }),

        ...(location.addressLine1 !== undefined && {
          addressLine1: location.addressLine1,
        }),

        ...(location.addressLine2 !== undefined && {
          addressLine2: location.addressLine2,
        }),

        ...(location.postalCode !== undefined && {
          postalCode: location.postalCode,
        }),

        ...(location.timezone !== undefined && {
          timezone: location.timezone,
        }),

        ...(location.phone !== undefined && {
          phone: location.phone,
        }),

        ...(location.latitude !== undefined && {
          latitude: location.latitude,
        }),

        ...(location.longitude !== undefined && {
          longitude: location.longitude,
        }),

        ...(location.email !== undefined && {
          email: location.email,
        }),
      },

      update: {
        tenantId: location.tenantId,
        code: location.code,
        name: location.name,
        type: location.type,
        isOperational: location.isOperational,
        country: location.country,

        ...(location.stateProvince !== undefined && {
          stateProvince: location.stateProvince,
        }),

        ...(location.city !== undefined && {
          city: location.city,
        }),

        ...(location.addressLine1 !== undefined && {
          addressLine1: location.addressLine1,
        }),

        ...(location.addressLine2 !== undefined && {
          addressLine2: location.addressLine2,
        }),

        ...(location.postalCode !== undefined && {
          postalCode: location.postalCode,
        }),

        ...(location.timezone !== undefined && {
          timezone: location.timezone,
        }),

        ...(location.phone !== undefined && {
          phone: location.phone,
        }),

        ...(location.latitude !== undefined && {
          latitude: location.latitude,
        }),

        ...(location.longitude !== undefined && {
          longitude: location.longitude,
        }),

        ...(location.email !== undefined && {
          email: location.email,
        }),
      },
    });

    return this.toDomain(row);
  }

  private toDomain(row: any): locationEntity {
    const props: LocationProps = {
      id: row.id,
      tenantId: row.tenantId,
      code: row.code,
      name: row.name,
      type: row.type,
      isOperational: row.isOperational,
      country: row.country,
      stateProvince: row.stateProvince ?? undefined,
      city: row.city ?? undefined,
      addressLine1: row.addressLine1 ?? undefined,
      addressLine2: row.addressLine2 ?? undefined,
      postalCode: row.postalCode ?? undefined,
      timezone: row.timezone ?? undefined,
      phone: row.phone ?? undefined,
      latitude: row.latitude ?? undefined,
      longitude: row.longitude ?? undefined,
      email: row.email ?? undefined,
      parentLocationId: row.parentLocationId,
      memberCreatedById: row.memberCreatedById,
    };

    return locationEntity.reconstitute(props);
  }
}
