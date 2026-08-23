import { v7 as uuidv7 } from "uuid";
import { InviteExpiredError, InviteAlreadyAcceptedError, InviteRevokedError, InviteNotPendingError, InviteNotResendableError, } from "./membershipInvite.errors";
const INVITE_TTL_HOURS = 24;
export class MembershipInvite {
    props;
    constructor(props) {
        this.props = props;
    }
    static create(input) {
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
            invitedById: input.invitedById,
            expiresAt: new Date(now.getTime() + ttl * 60 * 60 * 1000),
            acceptedAt: null,
            acceptedById: null,
            membershipId: null,
            createdAt: now,
            updatedAt: now,
            deletedAt: null,
            roles: null,
            ...(input.primaryLocationId && {
                primaryLocationId: input.primaryLocationId,
            }),
            ...(input.departmentId && {
                primaryDepartmentId: input.departmentId,
            }),
        });
    }
    static reconstitute(props) {
        return new MembershipInvite(props);
    }
    assertRedeemable(now) {
        if (this.props.status === "ACCEPTED")
            throw new InviteAlreadyAcceptedError();
        if (this.props.status === "REVOKED")
            throw new InviteRevokedError();
        if (this.props.status === "EXPIRED" || this.props.expiresAt < now) {
            this.props.status = "EXPIRED";
            throw new InviteExpiredError();
        }
    }
    resend(newTokenHash, ttlHours) {
        if (this.props.status !== "PENDING") {
            throw new InviteNotResendableError(this.props.status);
        }
        this.props.tokenHash = newTokenHash;
        this.props.expiresAt = new Date(Date.now() + ttlHours * 60 * 60 * 1000);
        this.props.updatedAt = new Date();
    }
    accept(acceptedById, membershipId, now) {
        this.assertRedeemable(now);
        this.props.status = "ACCEPTED";
        this.props.acceptedAt = now;
        this.props.acceptedById = acceptedById;
        this.props.membershipId = membershipId;
        this.props.updatedAt = now;
    }
    revoke(now) {
        if (this.props.status !== "PENDING") {
            throw new InviteNotPendingError(this.props.status);
        }
        this.props.status = "REVOKED";
        this.props.updatedAt = now;
        this.props.deletedAt = now;
    }
    expireIfDue(now) {
        if (this.props.status === "PENDING" && this.props.expiresAt < now) {
            this.props.status = "EXPIRED";
            this.props.updatedAt = now;
        }
    }
    get id() {
        return this.props.id;
    }
    get tenantId() {
        return this.props.tenantId;
    }
    get email() {
        return this.props.email;
    }
    get type() {
        return this.props.type;
    }
    get status() {
        return this.props.status;
    }
    get tokenHash() {
        return this.props.tokenHash;
    }
    get firstName() {
        return this.props.firstName;
    }
    get lastName() {
        return this.props.lastName;
    }
    get invitedById() {
        return this.props.invitedById;
    }
    get expiresAt() {
        return this.props.expiresAt;
    }
    get membershipId() {
        return this.props.membershipId;
    }
    get primaryLocationId() {
        return this.props.primaryLocationId;
    }
    get primaryDepartmentId() {
        return this.props.primaryDepartmentId;
    }
    get acceptedById() {
        return this.props.acceptedById;
    }
    get primaryLocation() {
        return this.props.primaryLocation;
    }
    get primaryDepartment() {
        return this.props.primaryDepartment;
    }
    get isPending() {
        return this.props.status === "PENDING";
    }
    get roles() {
        return this.props.roles;
    }
    toProps() {
        return this.props;
    }
}
//# sourceMappingURL=membershipInvite.entity.js.map