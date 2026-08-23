import { TenantRepository } from "../domain/tenant.repository";
import { RegisterUserUseCase } from "../../auth/application/registerUser.usecase";
import { PasswordHasher } from "../../auth/domain/passwordHasher";
import { CloneSystemRolesService } from "../../auth/application/cloneSystemRoles.service";
import { MembershipRoleRepository } from "../../role/domain/membershipRole.repository";
import { MembershipRepository } from "../../member/domain/membership.repository";
export interface SignupTenantInput {
    tenantName: string;
    slug: string;
    ownerFirstName: string;
    ownerLastName: string;
    ownerEmail: string;
    ownerPassword: string;
}
export interface SignupTenantResult {
    tenant: {
        id: string;
        slug: string;
        name: string;
    };
    user: {
        id: string;
        email: string;
        firstName: string;
        lastName: string;
    };
}
export declare class SignupTenantUseCase {
    private tenants;
    private registerUser;
    private hasher;
    private memberships;
    private cloneSystemRoles;
    private membershipRole;
    constructor(tenants: TenantRepository, registerUser: RegisterUserUseCase, hasher: PasswordHasher, memberships: MembershipRepository, cloneSystemRoles: CloneSystemRolesService, membershipRole: MembershipRoleRepository);
    execute(input: SignupTenantInput): Promise<SignupTenantResult>;
}
//# sourceMappingURL=signupTenant.usecase.d.ts.map