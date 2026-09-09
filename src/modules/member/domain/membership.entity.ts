import {
  MembershipStatus,
  MembershipType,
} from "../../../generated/prisma/enums";

import { v7 as uuidv7 } from "uuid";
import {
  MembershipDeactivatedError,
  MembershipSuspendedError,
} from "./membership.errors";
import { departmentProps } from "../../department/domain/department.entity";
import { LocationProps } from "../../location/domain/location.entity";
import { UserProps } from "../../auth/domain/user.entity";
import { MembershipRoleProps } from "../../memberRole/domain/membershipRole.entity";

export interface MembershipProps {
  id: string;
  userId: string;
  tenantId: string;
  deletedAt: Date | null;
  status: MembershipStatus;
  createdAt: Date;
  updatedAt: Date;
  inviteId?: string;
  type: MembershipType;
  primaryDepartment?: departmentProps;
  primaryLocation?: LocationProps;
  primaryLocationId?: string;
  primaryDepartmentId?: string;
  roles: MembershipRoleProps[] | null;
  deactivatedAt: Date | null;
  deactivatedById: string | null;
  deactivatedBy: UserProps | null;
  lastKnownRoles: any | null;
  previousMembership?: MembershipProps | null;
  previousMembershipId?: string | null;
}

export class Membership {
  private constructor(private props: MembershipProps) {}

  static create(input: {
    userId: string;
    tenantId: string;

    status?: MembershipStatus;
    inviteId?: string;
    type: MembershipType;
    primaryLocationId?: string | undefined;
    primaryDepartmentId?: string | undefined;
    previousMembershipId?: string | undefined;
  }): Membership {
    const now = new Date();
    return new Membership({
      id: uuidv7(),
      userId: input.userId,
      tenantId: input.tenantId,
      ...(input.primaryDepartmentId && {
        primaryDepartmentId: input.primaryDepartmentId,
      }),
      ...(input.previousMembershipId && {
        previousMembershipId: input.previousMembershipId,
      }),
      previousMembership: null,
      ...(input.primaryLocationId && {
        primaryLocationId: input.primaryLocationId,
      }),
      deletedAt: null,
      lastKnownRoles: null,
      deactivatedById: null,
      deactivatedAt: null,
      deactivatedBy: null,
      roles: null,
      status: input.status ?? "ACTIVE",
      type: input.type,
      createdAt: now,
      updatedAt: now,
      ...(input.inviteId && {
        inviteId: input.inviteId,
      }),
    });
  }

  static reconstitute(props: MembershipProps): Membership {
    return new Membership(props);
  }

  assertActive(): void {
    if (this.props.status === "SUSPENDED") {
      throw new MembershipSuspendedError();
    }
    if (this.props.status === "DEACTIVATED") {
      throw new MembershipDeactivatedError();
    }
  }

  activate(): void {
    this.props.status = "ACTIVE";
    this.props.updatedAt = new Date();
  }

  suspend(): void {
    this.props.status = "SUSPENDED";
    this.props.updatedAt = new Date();
  }
  deactivate(deactivatedById: string): void {
    if (this.props.status === MembershipStatus.DEACTIVATED) {
      throw new Error("Membership is already deactivated");
    }
    this.props.status = MembershipStatus.DEACTIVATED;
    this.props.deactivatedAt = new Date();
    this.props.deactivatedById = deactivatedById;
  }
  setLastKnownRoles(roles: string[]): void {
    this.props.lastKnownRoles = roles;
  }

  get id(): string {
    return this.props.id;
  }
  get lastKnownRoles(): any {
    return this.props.lastKnownRoles;
  }
  get userId(): string {
    return this.props.userId;
  }
  get tenantId(): string {
    return this.props.tenantId;
  }
  get inviteId(): string | undefined {
    return this.props.inviteId;
  }
  get roles(): MembershipRoleProps[] | null {
    return this.props.roles;
  }
  get deletedAt(): Date | null {
    return this.props.deletedAt;
  }
  get type(): MembershipType {
    return this.props.type;
  }
  get status(): MembershipStatus {
    return this.props.status;
  }
  get primaryLocation(): LocationProps | undefined {
    return this.props.primaryLocation;
  }
  get primaryDepartment(): departmentProps | undefined {
    return this.props.primaryDepartment;
  }
  get deactivatedAt(): Date | null {
    return this.props.deactivatedAt;
  }
  get deactivedById(): string | null {
    return this.props.deactivatedById;
  }
  get deactivedBy(): UserProps | null {
    return this.props.deactivatedBy;
  }
  get primaryLocationId(): string | undefined {
    return this.props.primaryLocationId;
  }
  get primaryDepartmentId(): string | undefined {
    return this.props.primaryDepartmentId;
  }
  toProps(): Readonly<MembershipProps> {
    return this.props;
  }
}
