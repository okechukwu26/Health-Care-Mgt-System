import { LocationStatus, LocationType } from "../../../generated/prisma/enums";
import { SubscriptionEntitlementService } from "../../subscription/domain/subscriptionEntitlement.service";
import { TenantRepository } from "../../tenant/domain/tenant.repository";
import { LocationRepository } from "../domain/location.repository";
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
export declare class CreateLocationUseCase {
    private tenantRepo;
    private locationRepo;
    private subscriptionEntitlementServiceRepo;
    constructor(tenantRepo: TenantRepository, locationRepo: LocationRepository, subscriptionEntitlementServiceRepo: SubscriptionEntitlementService);
    execute(input: CreateLocationInput): Promise<void>;
}
//# sourceMappingURL=createLocation.usecase.d.ts.map