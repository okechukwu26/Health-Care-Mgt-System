import { v7 as uuidv7 } from "uuid";
import { BadRequestError } from "../../../errors";
import { PatientAccountStatus } from "../../../generated/prisma/enums";
import { MembershipProps } from "../../member/domain/membership.entity";

const MAX_FAILED_LOGIN_ATTEMPTS = 5;
const LOCKOUT_DURATION_MINUTES = 30;

export interface PatientAccountProps {
  id: string;
  patientId: string;
  tenantId: string;
  email?: string;
  passwordHash?: string;
  status: PatientAccountStatus;
  emailVerifiedAt?: Date;
  lastLoginAt?: Date;
  failedLoginAttempts: number;
  lockedUntil?: Date | undefined;
  deletedAt?: Date | null;
  registeredByMembershipId?: string | null;
  registeredByMembership: MembershipProps | null;
  hasChangePassword: boolean;
}

export interface CreatePatientAccountInput {
  patientId: string;
  tenantId: string;
  email: string;
  passwordHasher: string;
  membershipId?: string;
}

export class PatientAccount {
  private constructor(private props: PatientAccountProps) {}

  static create(input: CreatePatientAccountInput): PatientAccount {
    return new PatientAccount({
      id: uuidv7(),
      patientId: input.patientId,
      tenantId: input.tenantId,
      status: PatientAccountStatus.PENDING,
      failedLoginAttempts: 0,
      deletedAt: null,
      email: input.email,
      passwordHash: input.passwordHasher,
      registeredByMembershipId: input.membershipId ?? null,
      registeredByMembership: null,
      hasChangePassword: false,
    });
  }

  static reconstitute(props: PatientAccountProps): PatientAccount {
    return new PatientAccount(props);
  }

  // ── domain behavior ──────────────────────────────────────────

  verifyEmail(): void {
    if (this.props.emailVerifiedAt) return; // already verified — no-op
    this.props.emailVerifiedAt = new Date();

    if (this.props.status === PatientAccountStatus.PENDING) {
      this.props.status = PatientAccountStatus.ACTIVE;
    }
  }

  setPassword(passwordHash: string): void {
    this.props.passwordHash = passwordHash;
  }

  isLocked(): boolean {
    if (this.props.status !== PatientAccountStatus.LOCKED) return false;

    if (this.props.lockedUntil && this.props.lockedUntil <= new Date()) {
      // lock has expired — clear it
      this.props.status = PatientAccountStatus.ACTIVE;
      this.props.lockedUntil = undefined;
      this.props.failedLoginAttempts = 0;
      return false;
    }

    return true;
  }

  assertLoginAllowed(): void {
    if (
      this.props.status === PatientAccountStatus.SUSPENDED ||
      this.props.status === PatientAccountStatus.DISABLED
    ) {
      throw new BadRequestError(
        `Account is ${this.props.status.toLowerCase()}`,
      );
    }
    if (this.isLocked()) {
      throw new BadRequestError(
        `Account is locked until ${this.props.lockedUntil?.toISOString()}`,
      );
    }
  }

  recordSuccessfulLogin(): void {
    this.props.lastLoginAt = new Date();
    this.props.failedLoginAttempts = 0;
    this.props.lockedUntil = undefined;
    if (
      this.props.status === PatientAccountStatus.LOCKED ||
      this.props.status === PatientAccountStatus.PENDING
    ) {
      this.props.status = PatientAccountStatus.ACTIVE;
    }
  }

  /**
   * Increments the failed-attempt counter and auto-locks once the
   * threshold is hit — callers don't need to separately decide when
   * to lock, this method owns that policy.
   */
  recordFailedLogin(): void {
    this.props.failedLoginAttempts += 1;

    if (this.props.failedLoginAttempts >= MAX_FAILED_LOGIN_ATTEMPTS) {
      this.props.status = PatientAccountStatus.LOCKED;
      this.props.lockedUntil = new Date(
        Date.now() + LOCKOUT_DURATION_MINUTES * 60 * 1000,
      );
    }
  }

  unlock(): void {
    if (this.props.status !== PatientAccountStatus.LOCKED) {
      throw new BadRequestError("Account is not locked");
    }
    this.props.status = PatientAccountStatus.ACTIVE;
    this.props.lockedUntil = undefined;
    this.props.failedLoginAttempts = 0;
  }

  suspend(): void {
    if (this.props.status === PatientAccountStatus.DISABLED) {
      throw new BadRequestError("Cannot suspend a disabled account");
    }
    this.props.status = PatientAccountStatus.SUSPENDED;
  }

  reactivate(): void {
    if (this.props.status === PatientAccountStatus.DISABLED) {
      throw new BadRequestError(
        "Disabled accounts cannot be reactivated — a new account is required",
      );
    }
    this.props.status = PatientAccountStatus.ACTIVE;
    this.props.lockedUntil = undefined;
    this.props.failedLoginAttempts = 0;
  }

  disable(): void {
    this.props.status = PatientAccountStatus.DISABLED;
    this.props.deletedAt = new Date();
  }

  get id() {
    return this.props.id;
  }
  get patientId() {
    return this.props.patientId;
  }
  get tenantId() {
    return this.props.tenantId;
  }
  get email() {
    return this.props.email;
  }
  get passwordHash() {
    return this.props.passwordHash;
  }
  get hasChangePassword() {
    return this.props.hasChangePassword;
  }
  get status() {
    return this.props.status;
  }
  get emailVerifiedAt() {
    return this.props.emailVerifiedAt;
  }
  get lastLoginAt() {
    return this.props.lastLoginAt;
  }
  get failedLoginAttempts() {
    return this.props.failedLoginAttempts;
  }
  get lockedUntil() {
    return this.props.lockedUntil;
  }
  get deletedAt() {
    return this.props.deletedAt;
  }
  get registeredByMembershipId() {
    return this.props.registeredByMembershipId;
  }
  get registeredByMembership() {
    return this.props.registeredByMembership;
  }

  toProps(): Readonly<PatientAccountProps> {
    return this.props;
  }
}
