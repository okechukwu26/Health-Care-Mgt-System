import { User, UserProps } from "./user.entity";

// User is a global identity now — no tenantId anywhere in this interface.
// Which tenant(s) a user can access lives on MembershipRepository instead.
export interface UserRepository {
  findById(id: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  save(user: User): Promise<void>;
  update(
    id: string,
    data: Partial<
      Pick<
        UserProps,
        | "firstName"
        | "lastName"
        | "passwordHash"
        | "hasPassword"
        | "status"
        | "lastLoginAt"
        | "hasChangePassword"
        | "profileUrl"
      >
    >,
  ): Promise<void>;
}
