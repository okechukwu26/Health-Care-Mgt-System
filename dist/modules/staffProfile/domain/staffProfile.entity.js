import { v7 as uuidv7 } from "uuid";
import { StaffProfileInactiveError } from "./staffProfile.errors";
export class StaffProfile {
    props;
    constructor(props) {
        this.props = props;
    }
    static create(input) {
        const now = new Date();
        return new StaffProfile({
            id: uuidv7(),
            tenantId: input.tenantId,
            membershipId: input.membershipId,
            employeeNo: input.employeeNo,
            locationId: input.locationId ?? null,
            departmentId: input.departmentId ?? null,
            jobTitle: input.jobTitle ?? null,
            specialty: input.specialty ?? null,
            licenseNumber: input.licenseNumber ?? null,
            employmentType: input.employmentType ?? null,
            hireDate: input.hireDate ?? null,
            terminationDate: null,
            isActive: true,
            createdAt: now,
            updatedAt: now,
            deletedAt: null,
            location: null,
            department: null,
            membership: null,
        });
    }
    static reconstitute(props) {
        return new StaffProfile(props);
    }
    get id() {
        return this.props.id;
    }
    get tenantId() {
        return this.props.tenantId;
    }
    get membershipId() {
        return this.props.membershipId;
    }
    get employeeNo() {
        return this.props.employeeNo;
    }
    get locationId() {
        return this.props.locationId;
    }
    get departmentId() {
        return this.props.departmentId;
    }
    get jobTitle() {
        return this.props.jobTitle;
    }
    get specialty() {
        return this.props.specialty;
    }
    get licenseNumber() {
        return this.props.licenseNumber;
    }
    get employmentType() {
        return this.props.employmentType;
    }
    get hireDate() {
        return this.props.hireDate;
    }
    get terminationDate() {
        return this.props.terminationDate;
    }
    get isActive() {
        return this.props.isActive;
    }
    get deletedAt() {
        return this.props.deletedAt;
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
    assertActive() {
        if (!this.props.isActive || this.props.deletedAt) {
            throw new StaffProfileInactiveError();
        }
    }
    updateDetails(input) {
        if (input.jobTitle !== undefined)
            this.props.jobTitle = input.jobTitle;
        if (input.specialty !== undefined)
            this.props.specialty = input.specialty;
        if (input.licenseNumber !== undefined)
            this.props.licenseNumber = input.licenseNumber;
        if (input.employmentType !== undefined)
            this.props.employmentType = input.employmentType;
        if (input.locationId !== undefined)
            this.props.locationId = input.locationId;
        if (input.departmentId !== undefined)
            this.props.departmentId = input.departmentId;
        this.props.updatedAt = new Date();
    }
    terminate(terminationDate = new Date()) {
        this.props.isActive = false;
        this.props.terminationDate = terminationDate;
        this.props.updatedAt = new Date();
    }
    reactivate() {
        this.props.isActive = true;
        this.props.terminationDate = null;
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
//# sourceMappingURL=staffProfile.entity.js.map