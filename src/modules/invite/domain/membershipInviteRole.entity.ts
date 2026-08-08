import { v7 as uuidv7 } from "uuid";
export interface InviteRoleProps {
  id: string;
  membershipInviteId: string;
  roleId: string;
  locationId?: string;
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
  get membershipInviteId(): string {
    return this.props.membershipInviteId;
  }

  toProps(): Readonly<InviteRoleProps> {
    return this.props;
  }
}
