import { MembershipSuspendedError } from "./membership.errors";
import { v7 as uuidv7 } from "uuid";
// The (User, Tenant) join — this is what actually varies per tenant now
// that User is a global identity. One user can hold many of these.
export class TenantMembership {
    props;
    constructor(props) {
        this.props = props;
    }
    static create(input) {
        const now = new Date();
        return new TenantMembership({
            id: uuidv7(),
            userId: input.userId,
            tenantId: input.tenantId,
            role: input.role ?? "MEMBER",
            status: input.status ?? "ACTIVE",
            createdAt: now,
            updatedAt: now,
        });
    }
    static reconstitute(props) {
        return new TenantMembership(props);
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
    get role() {
        return this.props.role;
    }
    get status() {
        return this.props.status;
    }
    toProps() {
        return this.props;
    }
}
//# sourceMappingURL=tenantMembership.entity.js.map