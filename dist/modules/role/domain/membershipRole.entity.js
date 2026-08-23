// domain/membershipRole.entity.ts
import { v7 as uuidv7 } from "uuid";
export class MembershipRole {
    props;
    constructor(props) {
        this.props = props;
    }
    static create(input) {
        return new MembershipRole({
            id: uuidv7(),
            membershipId: input.membershipId,
            roleId: input.roleId,
            createdAt: new Date(),
        });
    }
    static reconstitute(props) {
        return new MembershipRole(props);
    }
    get id() {
        return this.props.id;
    }
    get membershipId() {
        return this.props.membershipId;
    }
    get roleId() {
        return this.props.roleId;
    }
    get createdAt() {
        return this.props.createdAt;
    }
    /** Throws if this instance wasn't hydrated with role/permission data. */
    get role() {
        if (!this.props.role) {
            throw new Error("MembershipRole.role accessed before hydration — reconstitute with a query that joins Role");
        }
        return this.props.role;
    }
    get permissions() {
        if (!this.props.permissions) {
            throw new Error("MembershipRole.permissions accessed before hydration — reconstitute with a query that joins RolePermission");
        }
        return this.props.permissions;
    }
    hasPermission(code) {
        return this.permissions.some((p) => p.code === code);
    }
    toProps() {
        return this.props;
    }
}
//# sourceMappingURL=membershipRole.entity.js.map