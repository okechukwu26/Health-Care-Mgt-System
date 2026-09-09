import { v7 as uuidv7 } from "uuid";
import { ConflictException, RoleNotEditableError } from "./role.errors";
import { MembershipRoleProps } from "../../memberRole/domain/membershipRole.entity";

export interface RoleProps {
  id: string;
  code: string | null;
  tenantId: string;
  name: string;
  isSystem: boolean;
  isEditable: boolean;
  description: string | null;
  rolePermission: rolePermission[] | null;
  membershipRole: MembershipRoleProps[] | undefined;
}

export interface rolePermission {
  roleId: string;
  permissionId: string;
  permission: Permission[];
}

export interface Permission {
  id: string;
  code: string;
  name: string;
  module: string;
  action: string;
  group: string;
}

export class Role {
  private constructor(private props: RoleProps) {}

  static create(input: {
    tenantId: string;
    name: string;
    code: string;
    description?: string;
  }) {
    return new Role({
      id: uuidv7(),
      name: input.name,
      tenantId: input.tenantId,
      code: input.code,
      isSystem: false,
      isEditable: true,
      description: input.description!,
      rolePermission: null,
      membershipRole: [],
    });
  }

  static reconstitute(props: RoleProps): Role {
    return new Role(props);
  }

  get id(): string {
    return this.props.id;
  }

  get code(): string | null {
    return this.props.code;
  }

  get tenantId(): string {
    return this.props.tenantId;
  }

  get name(): string {
    return this.props.name;
  }
  get membershipRole(): MembershipRoleProps[] | undefined {
    return this.membershipRole;
  }
  get isSystem(): boolean {
    return this.props.isSystem;
  }

  get isEditable(): boolean {
    return this.props.isEditable;
  }

  get description(): string | null {
    return this.props.description;
  }

  get rolePermission(): rolePermission[] | null {
    return this.props.rolePermission;
  }

  assertEditable(): void {
    if (!this.props.isEditable || this.props.isSystem) {
      throw new RoleNotEditableError();
    }
  }
  checkForMember() {
    if (this.props.membershipRole && this.props.membershipRole.length > 0) {
      throw new ConflictException(this.props.membershipRole.length);
    }
  }

  hasPermission(permissionId: string): boolean {
    return (
      this.props.rolePermission?.some(
        (rp) => rp.permissionId === permissionId,
      ) ?? false
    );
  }

  /** Returns only the permissionIds from the input NOT already assigned to this role. */
  filterUnassigned(permissionIds: string[]): string[] {
    return permissionIds.filter((id) => !this.hasPermission(id));
  }

  /** Returns only the permissionIds from the input that ARE currently assigned to this role. */
  filterAssigned(permissionIds: string[]): string[] {
    return permissionIds.filter((id) => this.hasPermission(id));
  }

  toProps(): Readonly<RoleProps> {
    return this.props;
  }
}
