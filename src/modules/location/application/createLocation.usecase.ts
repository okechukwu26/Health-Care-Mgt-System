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
  code: string;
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

export class CreateLocationUseCase {
  constructor(
    private tenantRepo: TenantRepository,
    private locationRepo: LocationRepository,
    private subscriptionEntitlementServiceRepo: SubscriptionEntitlementService,
  ) {}

  async execute(input: CreateLocationInput) {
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
    const location = locationEntity.create({
      tenantId: input.tenantId,
      memberCreatedById: input.membershipId,
      code: input.code,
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
}
