import { UserRepository } from "../domain/user.repository";
import { PasswordHasher } from "../domain/passwordHasher";
import { MembershipWithTenant, TenantMemberShipRepository } from "../../member/domain/tenantMembership.repository";
export interface IdentifyUserInput {
    email: string;
    password: string;
}
export interface IdentifyUserResult {
    userId: string;
    firstName: string;
    lastName: string;
    tenants: MembershipWithTenant[];
}
/**
 * Step 1 of the two-step login flow.
 *
 * Verifies credentials globally (email + password), then returns every
 * active tenant this user has a membership at — so the client can show
 * a "choose your workspace" picker without the user needing to know or
 * type a tenantSlug.
 *
 * Deliberately does NOT issue a session token — that's step 2 (LoginUserUseCase),
 * once the user has chosen a tenant. This keeps the token scoped to a
 * specific (user, tenant) pair, which is what the rest of the middleware
 * stack expects.
 */
export declare class IdentifyUserUseCase {
    private users;
    private memberships;
    private hasher;
    constructor(users: UserRepository, memberships: TenantMemberShipRepository, hasher: PasswordHasher);
    execute(input: IdentifyUserInput): Promise<IdentifyUserResult>;
}
//# sourceMappingURL=identifyUser.usecase.d.ts.map