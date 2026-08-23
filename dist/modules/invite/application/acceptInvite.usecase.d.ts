import { MembershipInviteRepository } from "../domain/membershipInvite.repository";
import { PasswordHasher } from "../../auth/domain/passwordHasher";
import { UserRepository } from "../../auth/domain/user.repository";
import { MembershipRepository } from "../../member/domain/membership.repository";
import { MembershipRoleRepository } from "../../role/domain/membershipRole.repository";
export interface AcceptInviteInput {
    rawToken: string;
    password: string;
}
export interface AcceptInviteResult {
}
export declare class AcceptInviteUseCase {
    private invites;
    private users;
    private memberships;
    private hasher;
    private membershipRole;
    constructor(invites: MembershipInviteRepository, users: UserRepository, memberships: MembershipRepository, hasher: PasswordHasher, membershipRole: MembershipRoleRepository);
    execute(input: AcceptInviteInput): Promise<AcceptInviteResult>;
    verifyinviteStatus(token: string): Promise<Readonly<import("../domain/membershipInvite.entity").MembershipInviteProps>>;
}
//# sourceMappingURL=acceptInvite.usecase.d.ts.map