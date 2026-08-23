import { v7 as uuidv7 } from "uuid";
import { MembershipSuspendedError } from "./membership.errors";
export class Membership {
    props;
    constructor(props) {
        this.props = props;
    }
    static create(input) {
        const now = new Date();
        return new Membership({
            id: uuidv7(),
            userId: input.userId,
            tenantId: input.tenantId,
            ...(input.primaryDepartmentId && {
                primaryDepartmentId: input.primaryDepartmentId,
            }),
            ...(input.primaryLocationId && {
                primaryLocationId: input.primaryLocationId,
            }),
            status: input.status ?? "ACTIVE",
            type: input.type,
            createdAt: now,
            updatedAt: now,
            ...(input.inviteId && {
                inviteId: input.inviteId,
            }),
        });
    }
    static reconstitute(props) {
        return new Membership(props);
    }
    assertActive() {
        if (this.props.status === "SUSPENDED") {
            throw new MembershipSuspendedError();
        }
    }
    activate() {
        this.props.status = "ACTIVE";
        this.props.updatedAt = new Date();
    }
    suspend() {
        this.props.status = "SUSPENDED";
        this.props.updatedAt = new Date();
    }
    get id() {
        return this.props.id;
    }
    get userId() {
        return this.props.userId;
    }
    get tenantId() {
        return this.props.tenantId;
    }
    get inviteId() {
        return this.props.inviteId;
    }
    get type() {
        return this.props.type;
    }
    get status() {
        return this.props.status;
    }
    get primaryLocation() {
        return this.props.primaryLocation;
    }
    get primaryDepartment() {
        return this.props.primaryDepartment;
    }
    get primaryLocationId() {
        return this.props.primaryLocationId;
    }
    get primaryDepartmentId() {
        return this.props.primaryDepartmentId;
    }
    toProps() {
        return this.props;
    }
}
//# sourceMappingURL=membership.entity.js.map