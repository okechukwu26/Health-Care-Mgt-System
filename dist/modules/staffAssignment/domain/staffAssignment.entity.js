import { v7 as uuidv7 } from "uuid";
import { AssignmentAlreadyEndedError, InvalidAssignmentDateRangeError, } from "./staffAssignment.errors";
export class StaffAssignment {
    props;
    constructor(props) {
        this.props = props;
    }
    static create(input) {
        const now = new Date();
        return new StaffAssignment({
            id: uuidv7(),
            tenantId: input.tenantId,
            staffProfileId: input.staffProfileId,
            locationId: input.locationId,
            departmentId: input.departmentId ?? null,
            isPrimary: input.isPrimary ?? false,
            isActive: true,
            startDate: input.startDate ?? now,
            endDate: null,
            createdAt: now,
            updatedAt: now,
            deletedAt: null,
            location: null,
            department: null,
            membership: null,
            staffProfile: null,
        });
    }
    static reconstitute(props) {
        return new StaffAssignment(props);
    }
    get id() {
        return this.props.id;
    }
    get tenantId() {
        return this.props.tenantId;
    }
    get staffProfileId() {
        return this.props.staffProfileId;
    }
    get locationId() {
        return this.props.locationId;
    }
    get departmentId() {
        return this.props.departmentId;
    }
    get isPrimary() {
        return this.props.isPrimary;
    }
    get isActive() {
        return this.props.isActive;
    }
    get startDate() {
        return this.props.startDate;
    }
    get endDate() {
        return this.props.endDate;
    }
    get location() {
        return this.props.location;
    }
    get department() {
        return this.props.department;
    }
    get membership() {
        return this.props.membership;
    }
    get staffProfile() {
        return this.props.staffProfile;
    }
    makePrimary() {
        this.props.isPrimary = true;
        this.props.updatedAt = new Date();
    }
    makeSecondary() {
        this.props.isPrimary = false;
        this.props.updatedAt = new Date();
    }
    end(endDate = new Date()) {
        if (!this.props.isActive || this.props.endDate) {
            throw new AssignmentAlreadyEndedError();
        }
        if (endDate < this.props.startDate) {
            throw new InvalidAssignmentDateRangeError();
        }
        this.props.isActive = false;
        this.props.endDate = endDate;
        this.props.updatedAt = new Date();
    }
    softDelete() {
        this.props.deletedAt = new Date();
        this.props.isActive = false;
        this.props.updatedAt = new Date();
    }
    toProps() {
        return this.props;
    }
}
//# sourceMappingURL=staffAssignment.entity.js.map