import { v7 as uuidv7 } from "uuid";
export class EmergencyContact {
    props;
    constructor(props) {
        this.props = props;
    }
    static create(input) {
        const now = new Date();
        return new EmergencyContact({
            id: uuidv7(),
            tenantId: input.tenantId,
            patientId: input.patientId,
            fullName: input.fullName,
            ...(input.relationship && {
                relationship: input.relationship ?? null,
            }),
            ...(input.email && {
                phone: input.phone ?? null,
            }),
            ...(input.email && {
                email: input.email ?? null,
            }),
            address: input.address ?? null,
            isPrimary: input.isPrimary ?? false,
            createdAt: now,
            updatedAt: now,
            deletedAt: null,
        });
    }
    static reconstitute(props) {
        return new EmergencyContact(props);
    }
    get id() {
        return this.props.id;
    }
    get patientId() {
        return this.props.patientId;
    }
    get fullName() {
        return this.props.fullName;
    }
    get phone() {
        return this.props.phone;
    }
    get relationship() {
        return this.props.relationship;
    }
    get isPrimary() {
        return this.props.isPrimary;
    }
    makePrimary() {
        this.props.isPrimary = true;
        this.props.updatedAt = new Date();
    }
    makeSecondary() {
        this.props.isPrimary = false;
        this.props.updatedAt = new Date();
    }
    updateDetails(input) {
        if (input.fullName !== undefined)
            this.props.fullName = input.fullName;
        if (input.relationship !== undefined)
            this.props.relationship = input.relationship;
        if (input.phone !== undefined)
            this.props.phone = input.phone;
        if (input.email !== undefined)
            this.props.email = input.email;
        if (input.address !== undefined)
            this.props.address = input.address;
        this.props.updatedAt = new Date();
    }
    softDelete() {
        this.props.deletedAt = new Date();
        this.props.updatedAt = new Date();
    }
    toProps() {
        return this.props;
    }
}
//# sourceMappingURL=emergencyContact.entity.js.map