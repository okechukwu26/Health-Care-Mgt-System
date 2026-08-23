import { v7 as uuidv7 } from "uuid";
export class MembershipInviteRole {
    props;
    constructor(props) {
        this.props = props;
    }
    static create(input) {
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
    static reconstitute(props) {
        return new MembershipInviteRole(props);
    }
    get id() {
        return this.props.id;
    }
    get roleId() {
        return this.props.roleId;
    }
    get locationId() {
        return this.props.locationId;
    }
    get role() {
        return this.props.role;
    }
    get membershipInviteId() {
        return this.props.membershipInviteId;
    }
    toProps() {
        return this.props;
    }
}
//# sourceMappingURL=membershipInviteRole.entity.js.map