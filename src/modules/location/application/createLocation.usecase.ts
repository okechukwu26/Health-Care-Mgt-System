import { BadRequestError } from "../../../errors";
import {
  FeatureKey,
  LimitKey,
  LocationStatus,
  LocationType,
} from "../../../generated/prisma/enums";
import { SubscriptionEntitlementService } from "../../subscription/domain/subscriptionEntitlement.service";
import { TenantRepository } from "../../tenant/domain/tenant.repository";
import { locationEntity } from "../domain/location.entity";
import { LocationRepository } from "../domain/location.repository";

export interface LocationImageInput {
  url: string;
  fileName?: string;
  mimeType?: string;
  size?: number;
}

export interface CreateLocationInput {
  tenantId: string;
  memberCreatedById: string;
  parentLocationId?: string;
  name: string;
  status: LocationStatus;
  type: LocationType;
  isOperational: boolean;
  cityId?: string;
  stateId?: string;
  countryId?: string;
  countryName?: string;
  stateName?: string;
  cityName?: string;

  addressLine1?: string;
  addressLine2?: string;
  postalCode?: string;
  timezone?: string;
  phone?: string;
  latitude?: number;
  longitude?: number;
  email?: string;

  images?: LocationImageInput[];
}

const LOCATION_TYPE_PREFIX: Record<LocationType, string> = {
  HEADQUARTERS: "HQ",
  WAREHOUSE: "WRH",
  PHARMACY: "PHM",
  CLINIC: "CLN",
  REGIONAL_OFFICE: "RGO",
  HOSPITAL: "HSP",
  SPECIALIST_CENTER: "SPC",
  DIAGNOSTIC_CENTER: "DGC",
  LABORATORY: "LAB",
  ADMIN_OFFICE: "ADM",
  OTHER: "OTH",
};

function generateLocationCode(name: string, type: LocationType): string {
  const typePrefix =
    LOCATION_TYPE_PREFIX[type] ?? type.slice(0, 3).toUpperCase();

  const nameSlug = name
    .toUpperCase()
    .replace(/[^A-Z0-9\s]/g, "")
    .trim()
    .split(/\s+/)
    .map((word) => word.slice(0, 4))
    .slice(0, 2)
    .join("-");

  const suffix = Math.random().toString(36).substring(2, 6).toUpperCase();

  return `${typePrefix}-${nameSlug}-${suffix}`;
}

export class CreateLocationUseCase {
  constructor(
    private tenantRepo: TenantRepository,
    private locationRepo: LocationRepository,
    private subscriptionEntitlementServiceRepo: SubscriptionEntitlementService,
  ) {}

  async execute(input: CreateLocationInput) {
    await this.subscriptionEntitlementServiceRepo.check({
      tenantId: input.tenantId,

      limitKey: LimitKey.MAX_LOCATIONS,
    });

    const tenant = await this.tenantRepo.findById(input.tenantId);
    if (!tenant) {
      throw new BadRequestError("Tenant not found");
    }

    if (input.parentLocationId) {
      const location = await this.locationRepo.findLocationById(
        input.parentLocationId,
        input.tenantId,
      );
      if (!location) {
        throw new BadRequestError("parent location not found");
      }
    }

    const code = await this.generateUniqueCode(
      input.name,
      input.tenantId,
      input.type,
    );
    return this.locationRepo.create({
      tenantId: input.tenantId,
      memberCreatedById: input.memberCreatedById,
      code,
      status: input.status,
      name: input.name,
      locationType: input.type,
      isOperational: input.isOperational,
      ...(input.countryName && {
        countryName: input.countryName,
      }),
      ...(input.countryId && {
        countryId: input.countryId,
      }),
      ...(input.stateId && {
        stateId: input.stateId,
      }),
      ...(input.cityId && {
        cityId: input.cityId,
      }),
      ...(input.stateName && {
        stateName: input.stateName,
      }),
      ...(input.cityName && {
        cityName: input.cityName,
      }),
      ...(input.parentLocationId && {
        parentLocationId: input.parentLocationId,
      }),
      ...(input.addressLine1 && {
        addressLine1: input.addressLine1,
      }),
      ...(input.addressLine2 && {
        addressLine2: input.addressLine2,
      }),
      ...(input.postalCode && {
        postalCode: input.postalCode,
      }),
      ...(input.timezone && {
        timezone: input.timezone,
      }),
      ...(input.phone && {
        phone: input.phone,
      }),
      ...(input.latitude && {
        latitude: input.latitude,
      }),
      ...(input.longitude && {
        longitude: input.longitude,
      }),
      ...(input.email && {
        email: input.email,
      }),
      ...(input.images?.length && {
        locationImages: input.images.map((img, index) => ({
          url: img.url,
          ...(img.fileName && {
            fileName: img.fileName,
          }),
          ...(img.mimeType && {
            mimeType: img.mimeType,
          }),
          ...(img.size && {
            size: img.size,
          }),
          sortOrder: index,
          isPrimary: index === 0,
        })),
      }),
    });
  }

  private async generateUniqueCode(
    name: string,
    tenantId: string,
    type: LocationType,
  ): Promise<string> {
    const MAX_ATTEMPTS = 5;

    for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
      const code = generateLocationCode(name, type);
      const existing = await this.locationRepo.findByCode(code, tenantId);
      if (!existing) return code;
    }

    throw new BadRequestError(
      "Failed to generate a unique location code. Please try again.",
    );
  }
}
