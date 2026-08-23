import { v7 as uuidv7 } from "uuid";
import { PatientAlreadyDeceasedError } from "./patient.errors";
export class Patient {
    props;
    constructor(props) {
        this.props = props;
    }
    static create(input) {
        const now = new Date();
        return new Patient({
            id: uuidv7(),
            tenantId: input.tenantId,
            medicalRecordNo: input.medicalRecordNo,
            firstName: input.firstName,
            lastName: input.lastName,
            otherNames: input.otherNames ?? null,
            dateOfBirth: input.dateOfBirth,
            gender: input.gender,
            bloodGroup: input.bloodGroup ?? null,
            phone: input.phone ?? null,
            email: input.email ?? null,
            address: input.address ?? null,
            ...(input.maritalStatus && {
                maritalStatus: input.maritalStatus ?? null,
            }),
            city: input.city ?? null,
            stateProvince: input.stateProvince ?? null,
            postalCode: input.postalCode ?? null,
            country: input.country ?? null,
            ...(input.genotype && {
                genotype: input.genotype,
            }),
            primaryLocationId: input.primaryLocationId ?? null,
            registeredByMembershipId: input.registeredByMembershipId ?? null,
            status: input.status,
            nationality: input.nationality ?? null,
            religion: input.religion ?? null,
            language: input.language ?? null,
            createdAt: now,
            updatedAt: now,
            deletedAt: null,
            primaryLocation: null,
            registerByMembership: null,
        });
    }
    static reconstitute(props) {
        return new Patient(props);
    }
    get id() {
        return this.props.id;
    }
    get tenantId() {
        return this.props.tenantId;
    }
    get medicalRecordNo() {
        return this.props.medicalRecordNo;
    }
    get firstName() {
        return this.props.firstName;
    }
    get lastName() {
        return this.props.lastName;
    }
    get otherNames() {
        return this.props.otherNames;
    }
    get gender() {
        return this.props.gender;
    }
    get dateOfBirth() {
        return this.props.dateOfBirth;
    }
    get maritalStatus() {
        return this.props.maritalStatus;
    }
    get genotype() {
        return this.props.genotype;
    }
    get phone() {
        return this.props.phone;
    }
    get email() {
        return this.props.email;
    }
    get address() {
        return this.props.address;
    }
    get city() {
        return this.props.city;
    }
    get nationality() {
        return this.props.nationality;
    }
    get religion() {
        return this.props.religion;
    }
    get country() {
        return this.props.country;
    }
    get stateProvince() {
        return this.props.stateProvince;
    }
    get postalCode() {
        return this.props.postalCode;
    }
    get status() {
        return this.props.status;
    }
    get primaryLocationId() {
        return this.props.primaryLocationId;
    }
    get primaryLocation() {
        return this.props.primaryLocation;
    }
    get registerByMembership() {
        return this.props.registerByMembership;
    }
    get deletedAt() {
        return this.props.deletedAt;
    }
    get createdAt() {
        return this.props.createdAt;
    }
    updateDemographics(input) {
        if (input.firstName !== undefined)
            this.props.firstName = input.firstName;
        if (input.lastName !== undefined)
            this.props.lastName = input.lastName;
        if (input.dateOfBirth !== undefined)
            this.props.dateOfBirth = input.dateOfBirth;
        if (input.gender !== undefined)
            this.props.gender = input.gender;
        if (input.bloodGroup !== undefined)
            this.props.bloodGroup = input.bloodGroup;
        if (input.phone !== undefined)
            this.props.phone = input.phone;
        if (input.email !== undefined)
            this.props.email = input.email;
        if (input.address !== undefined)
            this.props.address = input.address;
        if (input.city !== undefined)
            this.props.city = input.city;
        if (input.stateProvince !== undefined)
            this.props.stateProvince = input.stateProvince;
        if (input.postalCode !== undefined)
            this.props.postalCode = input.postalCode;
        if (input.country !== undefined)
            this.props.country = input.country;
        if (input.religion !== undefined)
            this.props.religion = input.religion;
        if (input.country !== undefined)
            this.props.country = input.country;
        if (input.nationality !== undefined)
            this.props.nationality = input.nationality;
        if (input.maritalStatus !== undefined)
            this.props.maritalStatus = input.maritalStatus;
        if (input.postalCode !== undefined)
            this.props.postalCode = input.postalCode;
        if (input.primaryLocationId !== undefined)
            this.props.primaryLocationId = input.primaryLocationId;
        this.props.updatedAt = new Date();
    }
    markInactive() {
        this.props.status = "INACTIVE";
        this.props.updatedAt = new Date();
    }
    markActive() {
        this.props.status = "ACTIVE";
        this.props.updatedAt = new Date();
    }
    markDeceased() {
        if (this.props.status === "DECEASED") {
            throw new PatientAlreadyDeceasedError();
        }
        this.props.status = "DECEASED";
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
//# sourceMappingURL=patient.entity.js.map