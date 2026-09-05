import { isPrimary } from "node:cluster";
import { BadRequestError } from "../../../errors";
import { LocationStatus, Prisma } from "../../../generated/prisma/client";
import { db } from "../../../shared/kernel/prisma";
import { paginate, PaginatedResult } from "../../../shared/pagination";
import {
  locationEntity,
  LocationProps,
  LocationImageProps,
  LocationUpdateInput,
} from "../domain/location.entity";
import {
  CreateLocationRepoInput,
  LocationRepository,
} from "../domain/location.repository";
import {
  GeographyResolver,
  LocationGeographyInput,
} from "../infra/geography.resolver";
import { UpdateLocation } from "../application/updateLocation.usecase";
const LOCATION_SELECT = {
  id: true,
  addressLine1: true,
  name: true,
  addressLine2: true,
  code: true,
  isOperational: true,
  tenant: { select: { name: true, id: true } },
  status: true,
  postalCode: true,
  tenantId: true,
  timezone: true,
  parentLocationId: true,
  memberCreatedById: true,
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
        select: { firstName: true, lastName: true, email: true, id: true },
      },
    },
  },
  country: { select: { id: true, name: true } },
  state: { select: { id: true, name: true } },
  city: { select: { id: true, name: true } },
  locationImages: {
    select: {
      id: true,
      url: true,
      fileName: true,
      mimeType: true,
      size: true,
      sortOrder: true,
      isPrimary: true,
    },
    where: { deletedAt: null },
    orderBy: { sortOrder: "asc" as const },
  },
} satisfies Prisma.LocationSelect;

export class PrismaLocationRepository implements LocationRepository {
  private geography = new GeographyResolver();
  async findAllLocationByTenantId(
    where: Prisma.LocationWhereInput,
    select: Prisma.LocationSelect,
  ): Promise<LocationProps[] | []> {
    const data = await db().location.findMany({
      where,
      select,
      orderBy: {
        createdAt: "desc",
      },
    });

    return data.map((item) => this.toDomain(item).toProps());
  }
  async findLocations(tenantId: string): Promise<LocationProps[] | []> {
    const data = await db().location.findMany({
      where: {
        tenantId,
      },
      select: {
        id: true,
        name: true,
      },
    });
    return data.map((item) => this.toDomain(item).toProps());
  }
  async findByCode(code: string, tenantId: string) {
    const row = await db().location.findFirst({
      where: {
        code,
        tenantId,
      },
    });

    return row ? this.toDomain(row) : null;
  }
  async getAllPaginatedLocationByTenantId(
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

    return data;
  }

  async findLocationById(
    locationId: string,
    tenantId: string,
  ): Promise<LocationProps | null> {
    const row = await db().location.findUnique({
      where: {
        id: locationId,
        tenantId,
        status: LocationStatus.ACTIVE,
      },
      select: {
        id: true,
        addressLine1: true,
        name: true,
        addressLine2: true,
        city: true,
        code: true,
        isOperational: true,

        tenant: {
          select: {
            name: true,
            id: true,
          },
        },
        status: true,
        country: true,
        postalCode: true,
        tenantId: true,
        timezone: true,
        parentLocationId: true,
        memberCreatedById: true,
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
        locationImages: {
          select: {
            id: true,
            url: true,
            fileName: true,
            mimeType: true,
            size: true,
            sortOrder: true,
            isPrimary: true,
          },
          where: { deletedAt: null },
          orderBy: { sortOrder: "asc" },
        },
      },
    });

    if (!row) {
      return null;
    }

    return this.toDomain(row).toProps();
  }
  async getLocationForUpdate(
    locationId: string,
    tenantId: string,
  ): Promise<locationEntity | null> {
    const row = await db().location.findUnique({
      where: {
        id: locationId,
        tenantId,
      },
    });
    if (!row) {
      return null;
    }

    return this.toDomain(row);
  }
  async find(
    locationId: string,
    tenantId: string,
  ): Promise<locationEntity | null> {
    const row = await db().location.findUnique({
      where: {
        id: locationId,
        tenantId,
        status: LocationStatus.ACTIVE,
      },
      select: {
        id: true,
        addressLine1: true,
        name: true,
        addressLine2: true,
        city: true,
        state: true,

        code: true,
        isOperational: true,

        tenant: {
          select: {
            name: true,
            id: true,
          },
        },
        status: true,
        country: true,
        postalCode: true,
        tenantId: true,
        timezone: true,
        parentLocationId: true,
        memberCreatedById: true,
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
        locationImages: {
          select: {
            id: true,
            url: true,
            fileName: true,
            mimeType: true,
            size: true,
            sortOrder: true,
            isPrimary: true,
          },
          where: { deletedAt: null },
          orderBy: { sortOrder: "asc" },
        },
      },
    });

    if (!row) {
      return null;
    }

    return this.toDomain(row);
  }
  async create(input: CreateLocationRepoInput): Promise<locationEntity> {
    return db().$transaction(
      async (tx) => {
        const { countryId, stateId, cityId } = await this.geography.resolve(
          tx,
          {
            countryId: input.countryId!,
            countryName: input.countryName!,
            stateId: input.stateId!,
            stateName: input.stateName!,
            cityId: input.cityId!,
            cityName: input.cityName!,
          },
        );
        const {
          countryId: _cId,
          countryName: _cName,
          stateId: _sId,
          stateName: _sName,
          cityId: _ctId,
          cityName: _ctName,
          ...entityInput
        } = input;
        const entity = locationEntity.create({
          ...entityInput,
          countryId,
          stateId: stateId!,
          cityId: cityId!,
        });

        return this.persist(entity, tx);
      },
      { timeout: 6000 },
    );
  }
  private async persist(
    location: locationEntity,
    tx: Prisma.TransactionClient,
  ): Promise<locationEntity> {
    const images = location.locationImages;

    const row = await tx.location.upsert({
      where: { id: location.id },
      create: {
        id: location.id,
        tenantId: location.tenantId,
        code: location.code,
        name: location.name,
        type: location.type,
        memberCreatedById: location.membershipId,
        isOperational: location.isOperational,
        countryId: location.countryId,
        ...(location.stateId && { stateId: location.stateId }),
        ...(location.cityId && { cityId: location.cityId }),
        ...(location.parentLocationId && {
          parentLocationId: location.parentLocationId,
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
        ...(location.phone !== undefined && { phone: location.phone }),
        ...(location.latitude !== undefined && {
          latitude: location.latitude,
        }),
        ...(location.longitude !== undefined && {
          longitude: location.longitude,
        }),
        ...(location.email !== undefined && { email: location.email }),
        ...(images?.length && {
          locationImages: {
            create: images.map((img) => ({
              url: img.url,
              fileName: img.fileName ?? null,
              mimeType: img.mimeType ?? null,
              size: img.size ?? null,
              sortOrder: img.sortOrder ?? 0,
              isPrimary: img.isPrimary ?? false,
            })),
          },
        }),
      },
      update: {
        tenantId: location.tenantId,
        code: location.code,
        name: location.name,
        type: location.type,
        isOperational: location.isOperational,
        countryId: location.countryId,
        ...(location.stateId !== undefined && { stateId: location.stateId }),
        ...(location.cityId !== undefined && { cityId: location.cityId }),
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
        ...(location.phone !== undefined && { phone: location.phone }),
        ...(location.latitude !== undefined && {
          latitude: location.latitude,
        }),
        ...(location.longitude !== undefined && {
          longitude: location.longitude,
        }),
        ...(location.email !== undefined && { email: location.email }),
        // New images passed on update are appended, not replaced — see
        // note below if you need "replace all images" semantics instead.
        ...(images?.length && {
          locationImages: {
            create: images.map((img) => ({
              url: img.url,
              fileName: img.fileName ?? null,
              mimeType: img.mimeType ?? null,
              size: img.size ?? null,
              sortOrder: img.sortOrder ?? 0,
              isPrimary: img.isPrimary ?? false,
            })),
          },
        }),
      },
      select: LOCATION_SELECT,
    });

    return this.toDomain(row);
  }

  async update(
    id: string,
    payload: UpdateLocation & Partial<LocationGeographyInput>,
    newImageFiles: LocationImageProps[] | [],
  ): Promise<void> {
    await db().$transaction(
      async (tx) => {
        let countryId: string | undefined;
        let stateId: string | undefined;
        let cityId: string | undefined;
        const touchesGeography =
          payload.countryId ||
          payload.countryName ||
          payload.stateId ||
          payload.stateName ||
          payload.cityId ||
          payload.cityName;

        if (touchesGeography) {
          const existing =
            payload.countryId || payload.countryName
              ? undefined
              : await tx.location.findUniqueOrThrow({
                  where: { id },
                  select: { countryId: true },
                });

          const resolved = await this.geography.resolve(tx, {
            ...payload,
            countryId: payload.countryId! ?? existing?.countryId!,
          });

          countryId = resolved.countryId;
          stateId = resolved.stateId;
          cityId = resolved.cityId;
        }

        const {
          addressLine1,
          addressLine2,
          name,
          phone,
          postalCode,
          timezone,
          status,
          isOperational,
          type,
        } = payload;

        const data: Prisma.LocationUncheckedUpdateInput = {};

        if (addressLine1 !== undefined) data.addressLine1 = addressLine1;
        if (addressLine2 !== undefined) data.addressLine2 = addressLine2;
        if (isOperational !== undefined)
          data.isOperational = isOperational === "true";
        if (type !== undefined) data.type = type;
        if (name !== undefined) data.name = name;
        if (phone !== undefined) data.phone = phone;
        if (postalCode !== undefined) data.postalCode = postalCode;
        if (timezone !== undefined) data.timezone = timezone;
        if (countryId !== undefined) data.countryId = countryId;
        if (stateId !== undefined) data.stateId = stateId;
        if (cityId !== undefined) data.cityId = cityId;
        if (status !== undefined) data.status = status;

        if (status === LocationStatus.ACTIVE) {
          data.deletedAt = null;
        }
        if (
          status === LocationStatus.ARCHIVED ||
          status === LocationStatus.SUSPENDED
        ) {
          data.deletedAt = new Date();
          data.isOperational = false;
        }

        await tx.location.update({ where: { id }, data });

        if (newImageFiles && newImageFiles.length > 0) {
          const existingCount = await tx.locationImage.count({
            where: { locationId: id },
          });
          await tx.locationImage.createMany({
            data: newImageFiles.map((img, index) => ({
              locationId: id,
              url: img.url,
              size: img.size ?? null,
              mimeType: img.mimeType ?? null,
              isPrimary: existingCount === 0 && index === 0,
            })),
          });
        }
      },
      { timeout: 60000 },
    );
  }
  async getLocationStats(tenantId: string) {
    const [active, inActive] = await Promise.all([
      db().location.count({
        where: {
          tenantId,
          status: LocationStatus.ACTIVE,
        },
      }),
      db().location.count({
        where: {
          tenantId,
          status: {
            not: LocationStatus.ACTIVE,
          },
        },
      }),
    ]);
    return { active, inActive };
  }
  async deleteImage(
    locationId: string,
    imageId: string,
    tenantId: string,
    isPrimary: boolean,
  ): Promise<void> {
    await db().$transaction(async (tx) => {
      await tx.locationImage.delete({ where: { id: imageId } });

      if (isPrimary) {
        const nextPrimary = await tx.locationImage.findFirst({
          where: { locationId },
          orderBy: { createdAt: "asc" },
        });
        if (nextPrimary) {
          await tx.locationImage.update({
            where: { id: nextPrimary.id },
            data: { isPrimary: true },
          });
        }
      }
    });
  }
  async getLocationImage(
    id: string,
    locationId: string,
  ): Promise<LocationImageProps | null> {
    const row = await db().locationImage.findUnique({
      where: {
        id,
        locationId,
      },
    });
    return row
      ? {
          id: row.id,
          url: row.url,
          fileName: row.fileName!,
          mimeType: row.mimeType!,
          size: row.size!,
          sortOrder: row.sortOrder,
          isPrimary: row.isPrimary,
        }
      : null;
  }

  private toDomain(row: any): locationEntity {
    const props: LocationProps = {
      id: row.id,
      tenantId: row.tenantId,
      code: row.code,
      name: row.name,
      type: row.type,
      isOperational: row.isOperational,
      countryId: row.countryId ?? row.country?.id,
      stateId: row.stateId ?? row.state?.id ?? undefined,
      cityId: row.cityId ?? row.city?.id ?? undefined,
      country: row.country ?? undefined,
      state: row.state ? { id: row.state.id, name: row.state.name } : null,
      city: row.city ? { id: row.city.id, name: row.city.name } : null,
      status: row.status,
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
      memberCreatedBy: row.memberCreatedBy,
      parentLocation: row.parentLocation,
      locationImages: row.locationImages
        ? row.locationImages.map((img: any) => ({
            id: img.id,
            url: img.url,
            fileName: img.fileName ?? undefined,
            mimeType: img.mimeType ?? undefined,
            size: img.size ?? undefined,
            sortOrder: img.sortOrder,
            isPrimary: img.isPrimary,
          }))
        : undefined,
    };

    return locationEntity.reconstitute(props);
  }
}
