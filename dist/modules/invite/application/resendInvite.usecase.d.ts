import { UserRepository } from "../../auth/domain/user.repository";
import { TenantRepository } from "../../tenant/domain/tenant.repository";
import { MembershipInviteRepository } from "../domain/membershipInvite.repository";
import { membershipInviteRoleRepository } from "../domain/membershipInviteRole.respository";
export interface ResendInviteInput {
    inviteId: string;
    tenantId: string;
    requestedById: string;
}
export declare class ResendInviteUseCase {
    private invites;
    private membershipInviteRole;
    private tenantRepo;
    private users;
    constructor(invites: MembershipInviteRepository, membershipInviteRole: membershipInviteRoleRepository, tenantRepo: TenantRepository, users: UserRepository);
    execute(input: ResendInviteInput): Promise<void>;
}
//# sourceMappingURL=resendInvite.usecase.d.ts.map