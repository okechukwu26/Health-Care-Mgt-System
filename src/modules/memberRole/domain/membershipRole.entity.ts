export interface MembershipAccessDto {
  membershipRoleId: string;
  role: {
    id: string;
    code: string | null;
    name: string;
    isSystem: boolean;
  };
  permissions: {
    id: string;
    code: string;
    module: string;
    resource: string;
    action: string;
  }[];
}

// domain/membershipRole.entity.ts
import { v7 as uuidv7 } from "uuid";

export interface RoleSnapshot {
  id: string;
  code: string | null;
  name: string;
  description: string | null;
  isSystem: boolean;
}

export interface PermissionSnapshot {
  id: string;
  code: string;
  name: string;
  module: string;
  resource: string;
  action: string;
  group: string | null;
}

export interface MembershipRoleProps {
  id: string;
  membershipId: string;
  roleId: string;
  createdAt: Date;

  // Populated only when loaded via a query that joins Role/Permission.
  // Absent on a bare `.create()` — this entity doesn't know its own
  // role/permission data until the repository hydrates it.
  role?: RoleSnapshot;
  permissions?: PermissionSnapshot[];
}
export interface RoleWithPermissions extends RoleSnapshot {
  permissions: PermissionSnapshot[];
}

export class MembershipRole {
  private constructor(private props: MembershipRoleProps) {}

  static create(input: {
    membershipId: string;
    roleId: string;
  }): MembershipRole {
    return new MembershipRole({
      id: uuidv7(),
      membershipId: input.membershipId,
      roleId: input.roleId,
      createdAt: new Date(),
    });
  }

  static reconstitute(props: MembershipRoleProps): MembershipRole {
    return new MembershipRole(props);
  }

  get id(): string {
    return this.props.id;
  }
  get membershipId(): string {
    return this.props.membershipId;
  }
  get roleId(): string {
    return this.props.roleId;
  }
  get createdAt(): Date {
    return this.props.createdAt;
  }

  /** Throws if this instance wasn't hydrated with role/permission data. */
  get role(): RoleSnapshot {
    if (!this.props.role) {
      throw new Error(
        "MembershipRole.role accessed before hydration — reconstitute with a query that joins Role",
      );
    }
    return this.props.role;
  }

  get permissions(): PermissionSnapshot[] {
    if (!this.props.permissions) {
      throw new Error(
        "MembershipRole.permissions accessed before hydration — reconstitute with a query that joins RolePermission",
      );
    }
    return this.props.permissions;
  }

  hasPermission(code: string): boolean {
    return this.permissions.some((p) => p.code === code);
  }

  toProps(): Readonly<MembershipRoleProps> {
    return this.props;
  }
}
