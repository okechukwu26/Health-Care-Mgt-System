import { UserRepository } from "../domain/user.repository";

import { PasswordHasher } from "../domain/passwordHasher";
import { InvalidCredentialsError } from "../domain/user.errors";
import {
  MembershipWithTenant,
  TenantMemberShipRepository,
} from "../../member/domain/tenantMembership.repository";
import { BadRequestError } from "../../../errors";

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
export class IdentifyUserUseCase {
  constructor(
    private users: UserRepository,
    private memberships: TenantMemberShipRepository,
    private hasher: PasswordHasher,
  ) {}

  async execute(input: IdentifyUserInput): Promise<IdentifyUserResult> {
    const user = await this.users.findByEmail(input.email);
    console.log(user);
    // Don't reveal whether the email exists — return the same error for
    // "wrong email" and "wrong password" to avoid account enumeration.
    if (!user) throw new BadRequestError("invalid credentials");

    user.assertCanLogIn();
    if (!user.passwordHash || !user.hasPassword) {
      throw new BadRequestError("you dont have a password yet");
    }

    const valid = await this.hasher.compare(input.password, user.passwordHash!);
    console.log(valid);
    if (!valid) throw new BadRequestError("invalid credentials");

    const tenants = await this.memberships.findAllByUser(user.id);

    return {
      userId: user.id,
      firstName: (user.toProps() as any).firstName,
      lastName: (user.toProps() as any).lastName,
      tenants,
    };
  }
}
