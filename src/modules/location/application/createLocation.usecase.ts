import { BadRequestError } from "../../../errors";
import {
  FeatureKey,
  LimitKey,
  LocationStatus,
  LocationType,
} from "../../../generated/prisma/enums";
import { runInTransaction } from "../../../shared/kernel/prisma";
import { SubscriptionEntitlementService } from "../../subscription/domain/subscriptionEntitlement.service";
import { TenantRepository } from "../../tenant/domain/tenant.repository";
import { locationEntity } from "../domain/location.entity";
import { LocationRepository } from "../domain/location.repository";
import { v7 as uuidv7 } from "uuid";
export interface CreateLocationInput {
  tenantId: string;
  membershipId: string;

  parentLocationId: string;
  name: string;
  status: LocationStatus;
  type: LocationType;

  isOperational: boolean;

  country: string;

  stateProvince?: string;

  city?: string;

  addressLine1?: string;

  addressLine2?: string;

  postalCode?: string;

  timezone?: string;

  phone?: string;

  latitude?: number;

  longitude?: number;

  email?: string;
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

  // add more as your enum grows
};

function generateLocationCode(name: string, type: LocationType): string {
  const typePrefix =
    LOCATION_TYPE_PREFIX[type] ?? type.slice(0, 3).toUpperCase();

  const nameSlug = name
    .toUpperCase()
    .replace(/[^A-Z0-9\s]/g, "") // strip special chars
    .trim()
    .split(/\s+/) // split into words
    .map((word) => word.slice(0, 4)) // take up to 4 chars per word
    .slice(0, 2) // max 2 words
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
    console.log(input);
    await this.subscriptionEntitlementServiceRepo.check({
      tenantId: input.tenantId,
      feature: FeatureKey.MULTI_LOCATION,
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
    const location = locationEntity.create({
      tenantId: input.tenantId,
      memberCreatedById: input.membershipId,
      code,
      status: input.status,
      name: input.name,

      locationType: input.type,

      isOperational: input.isOperational,

      country: input.country,
      ...(input.parentLocationId && {
        parentLocationId: input.parentLocationId,
      }),

      ...(input.stateProvince !== undefined && {
        stateProvince: input.stateProvince,
      }),

      ...(input.city !== undefined && {
        city: input.city,
      }),

      ...(input.addressLine1 !== undefined && {
        addressLine1: input.addressLine1,
      }),

      ...(input.addressLine2 !== undefined && {
        addressLine2: input.addressLine2,
      }),

      ...(input.postalCode !== undefined && {
        postalCode: input.postalCode,
      }),

      ...(input.timezone !== undefined && {
        timezone: input.timezone,
      }),

      ...(input.phone !== undefined && {
        phone: input.phone,
      }),

      ...(input.latitude !== undefined && {
        latitude: input.latitude,
      }),

      ...(input.longitude !== undefined && {
        longitude: input.longitude,
      }),

      ...(input.email !== undefined && {
        email: input.email,
      }),
    });
    await this.locationRepo.save(location);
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
