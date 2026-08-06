import { v7 as uuidv7 } from "uuid";
import {
  InviteExpiredError,
  InviteAlreadyAcceptedError,
  InviteRevokedError,
  InviteNotPendingError,
} from "./membershipInvite.errors";
import { MembershipRole } from "./membership.entity";
import { InviteStatus } from "../../../generated/prisma/enums";

export interface MembershipInviteProps {
  id: string;
  tenantId: string;

  // Who is being invited. Email only — they may not have an account yet.
  // userId gets linked on acceptance when their account is known.
  email: string;
  role: MembershipRole;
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
}

const INVITE_TTL_HOURS = 24;

export class MembershipInvite {
  private constructor(private props: MembershipInviteProps) {}

  /**
   * Create a new pending invite. Does NOT generate the raw token here —
   * that's the use-case's job (it needs to email it), so it passes the
   * already-hashed value in. Pattern: use-case generates raw token, hashes
   * it, passes tokenHash here, emails the raw token. The raw token never
   * touches this entity or the repository.
   */
  static create(input: {
    tenantId: string;
    email: string;
    role: MembershipRole;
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
      role: input.role,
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
  get role(): MembershipRole {
    return this.props.role;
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
  get acceptedById(): string | null {
    return this.props.acceptedById;
  }
  get isPending(): boolean {
    return this.props.status === "PENDING";
  }

  toProps(): Readonly<MembershipInviteProps> {
    return this.props;
  }
}
