import { MembershipType } from "../../../generated/prisma/enums";
import { MembershipRepository } from "../../member/domain/membership.repository";
import { MembershipRoleRepository } from "../../role/domain/membershipRole.repository";
import { TenantRepository } from "../../tenant/domain/tenant.repository";
import { UserRepository } from "../../auth/domain/user.repository";
import { MembershipInviteRepository } from "../domain/membershipInvite.repository";
import { LocationRepository } from "../../location/domain/location.repository";
import { membershipInviteRoleRepository } from "../domain/membershipInviteRole.respository";
import { DepartmentRepository } from "../../department/domain/department.repository";
import { SubscriptionEntitlementService } from "../../subscription/domain/subscriptionEntitlement.service";
export interface SendInviteInput {
    email: string;
    tenantId: string;
    roleId: string;
    locationId?: string;
    departmentId?: string;
    invitedById: string;
    firstName: string;
    lastName: string;
    type: MembershipType;
}
export declare class SendInviteUseCase {
    private users;
    private invites;
    private memberships;
    private tenantRepo;
    private membershipRole;
    private location;
    private membershipInviteRole;
    private departmentRepo;
    private subscriptionEntitlementServiceRepo;
    constructor(users: UserRepository, invites: MembershipInviteRepository, memberships: MembershipRepository, tenantRepo: TenantRepository, membershipRole: MembershipRoleRepository, location: LocationRepository, membershipInviteRole: membershipInviteRoleRepository, departmentRepo: DepartmentRepository, subscriptionEntitlementServiceRepo: SubscriptionEntitlementService);
    execute(input: SendInviteInput): Promise<void>;
}
//# sourceMappingURL=sendInvite.usecase.d.ts.map