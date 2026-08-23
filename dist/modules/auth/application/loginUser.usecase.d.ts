import { UserRepository } from "../domain/user.repository";
import { PasswordHasher } from "../domain/passwordHasher";
import { TokenService } from "../domain/tokenService";
import { TenantRepository } from "../../tenant/domain/tenant.repository";
import { SessionRepository } from "../domain/session.repository";
import { UserProps } from "../domain/user.entity";
import { TenantProps } from "../../tenant/domain/tenant.entity";
import { MembershipRoleProps } from "../../role/domain/membershipRole.entity";
import { MembershipProps } from "../../member/domain/membership.entity";
import { MembershipRepository } from "../../member/domain/membership.repository";
import { MembershipRoleRepository } from "../../role/domain/membershipRole.repository";
export interface LoginInput {
    tenantSlug: string;
    email: string;
    password: string;
}
export interface LoginResult {
    token: string;
    user: Omit<UserProps, "passwordHash">;
    tenant: TenantProps;
    refreshToken: string;
    member: MembershipProps;
    role: MembershipRoleProps[];
}
export declare class LoginUserUseCase {
    private users;
    private memberships;
    private tenants;
    private hasher;
    private tokens;
    private session;
    private membershipRole;
    constructor(users: UserRepository, memberships: MembershipRepository, tenants: TenantRepository, hasher: PasswordHasher, tokens: TokenService, session: SessionRepository, membershipRole: MembershipRoleRepository);
    execute(input: LoginInput): Promise<LoginResult>;
}
//# sourceMappingURL=loginUser.usecase.d.ts.map