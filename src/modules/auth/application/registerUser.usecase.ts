import { User } from "../domain/user.entity";
import { UserRepository } from "../domain/user.repository";
import { Membership, MembershipRole } from "../domain/membership.entity";
import { MembershipRepository } from "../domain/membership.repository";
import { DuplicateMembershipError } from "../domain/membership.errors";

export interface RegisterUserInput {
  tenantId: string;
  firstName: string;
  lastName: string;
  email: string;
  passwordHash: string;
  role?: MembershipRole;
}

export interface RegisterUserResult {
  user: User;
  membership: Membership;
}

export class RegisterUserUseCase {
  constructor(
    private users: UserRepository,
    private memberships: MembershipRepository,
  ) {}

  async execute(input: RegisterUserInput): Promise<RegisterUserResult> {
    let user = await this.users.findByEmail(input.email);

    if (!user) {
      user = User.create({
        firstName: input.firstName,
        lastName: input.lastName,
        email: input.email,
        passwordHash: input.passwordHash,
      });
      await this.users.save(user);
    }

    const existingMembership = await this.memberships.findByUserAndTenant(
      user.id,
      input.tenantId,
    );
    if (existingMembership) throw new DuplicateMembershipError();

    const membership = Membership.create({
      userId: user.id,
      tenantId: input.tenantId,
      role: input.role ?? "MEMBER",
    });
    await this.memberships.save(membership);

    return { user, membership };
  }
}
