import { InvalidUserDataError, UserSuspendedError } from "./user.errors";

export type UserStatus = "ACTIVE" | "SUSPENDED" | "DEACTIVATED";

// Global identity — no tenantId. What a person can do at a given tenant
// lives on the Membership entity, not here.
export interface UserProps {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  passwordHash: string;
  status: UserStatus;
  lastLoginAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export class User {
  private constructor(private props: UserProps) {}

  // passwordHash must already be hashed — hashing is the password hasher
  // port's job (infrastructure concern), the entity never sees a plaintext
  // password or knows bcrypt exists.
  static create(input: {
    firstName: string;
    lastName: string;
    email: string;
    passwordHash: string;
    status?: UserStatus;
  }): User {
    if (!input.firstName.trim() || !input.lastName.trim()) {
      throw new InvalidUserDataError("firstName and lastName are required");
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) {
      throw new InvalidUserDataError("a valid email is required");
    }

    const now = new Date();
    return new User({
      id: crypto.randomUUID(),
      firstName: input.firstName,
      lastName: input.lastName,
      email: input.email.toLowerCase(),
      passwordHash: input.passwordHash,
      status: input.status ?? "ACTIVE",
      lastLoginAt: null,
      createdAt: now,
      updatedAt: now,
    });
  }

  static reconstitute(props: UserProps): User {
    return new User(props);
  }

  // Guard belongs on the entity: "can this user log in right now" is a
  // business rule, not something the route handler should decide inline.
  // This is a GLOBAL check (account-level) — whether they can act inside
  // a specific tenant is Membership.assertActive()'s job, not this one.
  assertCanLogIn(): void {
    if (
      this.props.status === "SUSPENDED" ||
      this.props.status === "DEACTIVATED"
    ) {
      throw new UserSuspendedError();
    }
  }

  recordLogin(now: Date): void {
    this.props.lastLoginAt = now;
    this.props.updatedAt = now;
  }

  get id(): string {
    return this.props.id;
  }
  get email(): string {
    return this.props.email;
  }
  get passwordHash(): string {
    return this.props.passwordHash;
  }
  get status(): UserStatus {
    return this.props.status;
  }
  get firstName(): string {
    return this.props.firstName;
  }
  get lastName(): string {
    return this.props.lastName;
  }
  toProps(): Readonly<UserProps> {
    return this.props;
  }
  toPublicProps(): Readonly<Omit<UserProps, "passwordHash">> {
    const { passwordHash, ...publicProps } = this.props;
    return publicProps;
  }
}
