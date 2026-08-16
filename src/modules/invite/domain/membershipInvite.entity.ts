import { v7 as uuidv7 } from "uuid";
import {
  InviteExpiredError,
  InviteAlreadyAcceptedError,
  InviteRevokedError,
  InviteNotPendingError,
  InviteNotResendableError,
} from "./membershipInvite.errors";

import { InviteStatus, MembershipType } from "../../../generated/prisma/enums";

export interface MembershipInviteProps {
  id: string;
  tenantId: string;
  type: MembershipType;
  // Who is being invited. Email only — they may not have an account yet.
  // userId gets linked on acceptance when their account is known.
  email: string;

  status: InviteStatus;
  firstName: string;
  lastName: string;
  // Stored as a SHA-256 hash — the raw token lives only in the email
  // link and never in the DB. Verified by hashing the submitted token
  // and comparing to this value.
  tokenHash: string;

  invitedById: string;
  expiresAt: Date;

  // Filled in on acceptance
  acceptedAt: Date | null;
  acceptedById: string | null;

  // The Membership row created when the invite is accepted — null until then.
  membershipId: string | null;

  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
  roles: MembershipInviteRoles[] | null;
  primaryLocationId?: string;
}
export interface MembershipInviteRoles {
  id: string;
  membershipInviteId: string;
  locationId?: string;
  roleId: string;
}

const INVITE_TTL_HOURS = 24;

export class MembershipInvite {
  private constructor(private props: MembershipInviteProps) {}
  static create(input: {
    tenantId: string;
    email: string;
    type: MembershipType;
    tokenHash: string;
    invitedById: string;
    firstName: string;
    lastName: string;
    ttlHours?: number;
  }): MembershipInvite {
    const now = new Date();
    const ttl = input.ttlHours ?? INVITE_TTL_HOURS;
    return new MembershipInvite({
      id: uuidv7(),
      tenantId: input.tenantId,
      email: input.email.toLowerCase(),
      type: input.type,
      status: "PENDING",
      tokenHash: input.tokenHash,
      firstName: input.firstName,
      lastName: input.lastName,
      invitedById: input.invitedById,
      expiresAt: new Date(now.getTime() + ttl * 60 * 60 * 1000),
      acceptedAt: null,
      acceptedById: null,
      membershipId: null,
      createdAt: now,
      updatedAt: now,
      deletedAt: null,
      roles: null,
    });
  }

  static reconstitute(props: MembershipInviteProps): MembershipInvite {
    return new MembershipInvite(props);
  }

  // ── guards ──────────────────────────────────────────────────────────────────

  /**
   * Call this before doing anything with the invite — it enforces the full
   * state machine in one place so callers can't accidentally skip a check.
   */
  assertRedeemable(now: Date): void {
    if (this.props.status === "ACCEPTED")
      throw new InviteAlreadyAcceptedError();
    if (this.props.status === "REVOKED") throw new InviteRevokedError();
    if (this.props.status === "EXPIRED" || this.props.expiresAt < now) {
      // Lazily mark it expired on first read — same pattern as subscription
      // lazy expiry, avoids needing a cron sweep.
      this.props.status = "EXPIRED";
      throw new InviteExpiredError();
    }
  }
  resend(newTokenHash: string, ttlHours: number): void {
    if (this.props.status !== "PENDING") {
      throw new InviteNotResendableError(this.props.status);
    }
    this.props.tokenHash = newTokenHash;
    this.props.expiresAt = new Date(Date.now() + ttlHours * 60 * 60 * 1000);
    this.props.updatedAt = new Date();
  }
  // ── state transitions ────────────────────────────────────────────────────────

  accept(acceptedById: string, membershipId: string, now: Date): void {
    this.assertRedeemable(now);
    this.props.status = "ACCEPTED";
    this.props.acceptedAt = now;
    this.props.acceptedById = acceptedById;
    this.props.membershipId = membershipId;
    this.props.updatedAt = now;
  }

  revoke(now: Date): void {
    if (this.props.status !== "PENDING") {
      throw new InviteNotPendingError(this.props.status);
    }
    this.props.status = "REVOKED";
    this.props.updatedAt = now;
  }

  expireIfDue(now: Date): void {
    if (this.props.status === "PENDING" && this.props.expiresAt < now) {
      this.props.status = "EXPIRED";
      this.props.updatedAt = now;
    }
  }

  // ── getters ─────────────────────────────────────────────────────────────────

  get id(): string {
    return this.props.id;
  }
  get tenantId(): string {
    return this.props.tenantId;
  }
  get email(): string {
    return this.props.email;
  }
  get type(): MembershipType {
    return this.props.type;
  }
  get status(): InviteStatus {
    return this.props.status;
  }
  get tokenHash(): string {
    return this.props.tokenHash;
  }
  get firstName(): string {
    return this.props.firstName;
  }
  get lastName(): string {
    return this.props.lastName;
  }
  get invitedById(): string {
    return this.props.invitedById;
  }
  get expiresAt(): Date {
    return this.props.expiresAt;
  }
  get membershipId(): string | null {
    return this.props.membershipId;
  }
  get primaryLocationId(): string | undefined {
    return this.props.primaryLocationId;
  }
  get acceptedById(): string | null {
    return this.props.acceptedById;
  }
  get isPending(): boolean {
    return this.props.status === "PENDING";
  }
  get roles(): MembershipInviteRoles[] | null {
    return this.props.roles;
  }

  toProps(): Readonly<MembershipInviteProps> {
    return this.props;
  }
}
