import { UserProps } from "./../../auth/domain/user.entity";
import { v7 as uuidv7 } from "uuid";
import {
  InviteExpiredError,
  InviteAlreadyAcceptedError,
  InviteRevokedError,
  InviteNotPendingError,
  InviteNotResendableError,
  InviteRejectedError,
} from "./membershipInvite.errors";

import { InviteStatus, MembershipType } from "../../../generated/prisma/enums";
import { LocationProps } from "../../location/domain/location.entity";
import { departmentProps } from "../../department/domain/department.entity";
import { TenantProps } from "../../tenant/domain/tenant.entity";
import { MembershipProps } from "../../member/domain/membership.entity";

export interface MembershipInviteProps {
  id: string;
  tenantId: string;
  type: MembershipType;

  email: string;

  status: InviteStatus;
  firstName: string;
  lastName: string;

  tokenHash: string;

  invitedById: string;
  expiresAt: Date;

  acceptedAt: Date | null;
  acceptedById: string | null;
  revokedById: string | null;
  revokedBy: UserProps | null;

  membershipId: string | null;
  invitedBy: UserProps | null;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
  rejectedAt: Date | null;
  roles: MembershipInviteRoles[] | null;
  primaryLocationId?: string;
  primaryDepartmentId?: string;
  primaryLocation?: LocationProps | null;
  primaryDepartment?: departmentProps | null;
  tenant: TenantProps | null;
  previousMembershipId?: string | null | undefined;
  previousMembership: MembershipProps | null;
}
export interface MembershipInviteRoles {
  id: string;
  membershipInviteId: string;
  locationId?: string;
  roleId: string;
  role: {
    name: true;
    id: true;
    code: true;
  };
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
    primaryLocationId?: string;
    departmentId?: string;
    previousMembershipId?: string;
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
      previousMembership: null,
      ...(input.previousMembershipId && {
        previousMembershipId: input.previousMembershipId,
      }),
      invitedById: input.invitedById,
      expiresAt: new Date(now.getTime() + ttl * 60 * 60 * 1000),
      acceptedAt: null,
      acceptedById: null,
      membershipId: null,
      invitedBy: null,
      createdAt: now,
      updatedAt: now,
      deletedAt: null,
      revokedById: null,
      revokedBy: null,
      rejectedAt: null,
      roles: null,
      tenant: null,
      ...(input.primaryLocationId && {
        primaryLocationId: input.primaryLocationId,
      }),
      ...(input.departmentId && {
        primaryDepartmentId: input.departmentId,
      }),
    });
  }

  static reconstitute(props: MembershipInviteProps): MembershipInvite {
    return new MembershipInvite(props);
  }

  assertRedeemable(now: Date): void {
    if (this.props.status === InviteStatus.ACCEPTED)
      throw new InviteAlreadyAcceptedError();
    if (this.props.status === InviteStatus.REVOKED)
      throw new InviteRevokedError();
    if (
      this.props.status === InviteStatus.EXPIRED ||
      this.props.expiresAt < now
    ) {
      this.props.status = InviteStatus.EXPIRED;
      throw new InviteExpiredError();
    }
  }
  rejectInvite(now: Date): void {
    if (this.props.status === InviteStatus.ACCEPTED)
      throw new InviteAlreadyAcceptedError();
    if (this.props.status === InviteStatus.REVOKED)
      throw new InviteRevokedError();
    if (this.props.status === InviteStatus.REJECTED)
      throw new InviteRejectedError();
    if (
      this.props.status === InviteStatus.EXPIRED ||
      this.props.expiresAt < now
    ) {
      this.props.status = InviteStatus.EXPIRED;
      throw new InviteExpiredError();
    }
    this.props.status = InviteStatus.REJECTED;
    this.props.rejectedAt = now;
  }
  resend(newTokenHash: string, ttlHours: number): void {
    if (this.props.status === InviteStatus.ACCEPTED) {
      throw new InviteNotResendableError(this.props.status);
    }
    this.props.tokenHash = newTokenHash;
    this.props.expiresAt = new Date(Date.now() + ttlHours * 60 * 60 * 1000);
    this.props.updatedAt = new Date();
    this.props.status = InviteStatus.PENDING;
    this.props.deletedAt = null;
  }

  accept(acceptedById: string, membershipId: string, now: Date): void {
    this.assertRedeemable(now);
    this.props.status = "ACCEPTED";
    this.props.acceptedAt = now;
    this.props.acceptedById = acceptedById;
    this.props.membershipId = membershipId;
    this.props.updatedAt = now;
  }

  revoke(now: Date, revokedId: string): void {
    if (this.props.status !== "PENDING") {
      throw new InviteNotPendingError(this.props.status);
    }
    this.props.status = "REVOKED";
    this.props.updatedAt = now;
    this.props.deletedAt = now;
    this.props.revokedById = revokedId;
  }

  expireIfDue(now: Date): void {
    if (this.props.status === "PENDING" && this.props.expiresAt < now) {
      this.props.status = "EXPIRED";
      this.props.updatedAt = now;
    }
  }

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
  get revokedById(): string | null {
    return this.props.revokedById;
  }
  get revokedBy(): UserProps | null {
    return this.props.revokedBy;
  }
  get invitedBy(): UserProps | null {
    return this.props.invitedBy;
  }
  get tenant(): TenantProps | null {
    return this.props.tenant;
  }
  get membershipId(): string | null {
    return this.props.membershipId;
  }
  get primaryLocationId(): string | undefined {
    return this.props.primaryLocationId;
  }
  get primaryDepartmentId(): string | undefined {
    return this.props.primaryDepartmentId;
  }
  get acceptedById(): string | null {
    return this.props.acceptedById;
  }
  get primaryLocation(): LocationProps | undefined | null {
    return this.props.primaryLocation;
  }
  get primaryDepartment(): departmentProps | undefined | null {
    return this.props.primaryDepartment;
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
