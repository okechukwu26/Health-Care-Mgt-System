import { User } from "../domain/user.entity";
import { UserRepository } from "../domain/user.repository";
import { MembershipRole } from "../../role/domain/membershipRole.entity";
import { Membership } from "../../member/domain/membership.entity";
export interface RegisterUserInput {
    tenantId: string;
    firstName: string;
    lastName: string;
    email: string;
    passwordHash?: string;
    role?: MembershipRole;
}
export interface RegisterUserResult {
    user: User;
    membership: Membership;
}
export declare class RegisterUserUseCase {
    private users;
    constructor(users: UserRepository);
    execute(input: RegisterUserInput): Promise<User>;
}
//# sourceMappingURL=registerUser.usecase.d.ts.map