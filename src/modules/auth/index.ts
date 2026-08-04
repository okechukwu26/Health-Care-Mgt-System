import { PrismaUserRepository } from "./infrastructure/prismaUser.repository";
import { PrismaMembershipRepository } from "./infrastructure/prismaMembership.repository";
import { BcryptPasswordHasher } from "./infrastructure/bcryptPasswordHasher";
import { RegisterUserUseCase } from "./application/registerUser.usecase";

export { authPublicRoutes, authProtectedRoutes } from "./auth.routes";
export type { User } from "./domain/user.entity";
export type { Membership } from "./domain/membership.entity";
export type { PasswordHasher } from "./domain/passwordHasher";

// Exported as ready-to-use instances (not classes) so other modules —
// namely tenant's signup flow — can create a user+membership and hash a
// password without reaching into auth's domain/infrastructure folders.
export const registerUserUseCase = new RegisterUserUseCase(
  new PrismaUserRepository(),
  new PrismaMembershipRepository(),
);
export const passwordHasher = new BcryptPasswordHasher();
