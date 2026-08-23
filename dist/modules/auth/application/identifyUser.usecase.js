import { InvalidCredentialsError } from "../domain/user.errors";
import { BadRequestError } from "../../../errors";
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
    users;
    memberships;
    hasher;
    constructor(users, memberships, hasher) {
        this.users = users;
        this.memberships = memberships;
        this.hasher = hasher;
    }
    async execute(input) {
        const user = await this.users.findByEmail(input.email);
        // Don't reveal whether the email exists — return the same error for
        // "wrong email" and "wrong password" to avoid account enumeration.
        if (!user)
            throw new InvalidCredentialsError();
        user.assertCanLogIn();
        if (!user.passwordHash || !user.hasPassword) {
            throw new BadRequestError("you dont have a password yet");
        }
        const valid = await this.hasher.compare(input.password, user.passwordHash);
        if (!valid)
            throw new InvalidCredentialsError();
        const tenants = await this.memberships.findAllByUser(user.id);
        return {
            userId: user.id,
            firstName: user.toProps().firstName,
            lastName: user.toProps().lastName,
            tenants,
        };
    }
}
//# sourceMappingURL=identifyUser.usecase.js.map