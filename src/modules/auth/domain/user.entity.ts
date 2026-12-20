import { changePassword } from "./../../patientAccount/validation";
import { LocationProps } from "../../location/domain/location.entity";
import {
  InvalidUserDataError,
  UserNoPasswordError,
  UserSuspendedError,
} from "./user.errors";
import { v7 as uuidv7 } from "uuid";
export type UserStatus = "ACTIVE" | "SUSPENDED" | "DEACTIVATED";

// Global identity — no tenantId. What a person can do at a given tenant
// lives on the Membership entity, not here.
export interface UserProps {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  passwordHash?: string;
  status: UserStatus;
  lastLoginAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  hasPassword?: boolean;
  primaryLocationId?: string;
  primaryLocation?: LocationProps | null;
  hasChangePassword: boolean;
  profileUrl?: string | null;
}

export class User {
  private constructor(private props: UserProps) { }

  static create(input: {
    firstName: string;
    lastName: string;
    email: string;
    passwordHash?: string;
    status?: UserStatus;
    hasPassword?: boolean;
    locationId?: string;
    hasChangePassword?: boolean;
  }): User {
    if (!input.firstName.trim() || !input.lastName.trim()) {
      throw new InvalidUserDataError("firstName and lastName are required");
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) {
      throw new InvalidUserDataError("a valid email is required");
    }

    const now = new Date();
    return new User({
      id: uuidv7(),
      firstName: input.firstName,
      lastName: input.lastName,
      email: input.email.toLowerCase(),
      ...(input.passwordHash && {
        passwordHash: input.passwordHash,
        hasPassword: input.hasPassword,
      }),

      hasChangePassword: input.hasChangePassword ?? false,
      ...(input.locationId && {
        primaryLocationId: input.locationId,
      }),
      status: input.status ?? "ACTIVE",
      lastLoginAt: null,
      createdAt: now,
      updatedAt: now,
    });
  }

  static reconstitute(props: UserProps): User {
    return new User(props);
  }

  assertCanLogIn(): void {
    if (
      this.props.status === "SUSPENDED" ||
      this.props.status === "DEACTIVATED"
    ) {
      throw new UserSuspendedError();
    }
  }
  changePassword(): void {
    this.props.hasChangePassword = true;
  }
  recordLogin(now: Date): void {
    this.props.lastLoginAt = now;
    this.props.updatedAt = now;
  }
  noPassword(): void {
    if (!this.props.passwordHash || !this.props.hasPassword) {
      throw new UserNoPasswordError();
    }
  }

  get id(): string {
    return this.props.id;
  }
  get email(): string {
    return this.props.email;
  }
  get passwordHash(): string | undefined {
    return this.props.passwordHash;
  }
  get status(): UserStatus {
    return this.props.status;
  }
  get firstName(): string {
    return this.props.firstName;
  }
  get hasPassword(): boolean {
    return this.props.hasPassword!;
  }
  get lastName(): string {
    return this.props.lastName;
  }
  get hasChangePassword(): boolean {
    return this.props.hasChangePassword;
  }
  get primaryLocation(): LocationProps | undefined | null {
    return this.props.primaryLocation;
  }
  toProps(): Readonly<UserProps> {
    return this.props;
  }
  toPublicProps(): Readonly<Omit<UserProps, "passwordHash">> {
    const { passwordHash, ...publicProps } = this.props;
    return publicProps;
  }
}
