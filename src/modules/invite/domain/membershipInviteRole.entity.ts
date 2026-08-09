import { v7 as uuidv7 } from "uuid";
export interface InviteRoleProps {
  id: string;
  membershipInviteId: string;
  roleId: string;
  locationId?: string;
  role: {
    name: string | null;
  };
}
export class MembershipInviteRole {
  private constructor(private props: InviteRoleProps) {}
  static create(input: {
    membershipInviteId: string;
    roleId: string;
    locationId?: string;
  }): MembershipInviteRole {
    return new MembershipInviteRole({
      id: uuidv7(),
      membershipInviteId: input.membershipInviteId,
      roleId: input.roleId,
      ...(input.locationId && {
        locationId: input.locationId,
      }),
      role: {
        name: null,
      },
    });
  }
  static reconstitute(props: InviteRoleProps): MembershipInviteRole {
    return new MembershipInviteRole(props);
  }
  get id(): string {
    return this.props.id;
  }
  get roleId(): string {
    return this.props.roleId;
  }
  get locationId(): string | undefined {
    return this.props.locationId;
  }
  get role(): { name: string | null } {
    return this.props.role;
  }
  get membershipInviteId(): string {
    return this.props.membershipInviteId;
  }

  toProps(): Readonly<InviteRoleProps> {
    return this.props;
  }
}
