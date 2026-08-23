import { v7 as uuidv7 } from "uuid";
export class InsurancePolicy {
    props;
    constructor(props) {
        this.props = props;
    }
    static create(input) {
        const now = new Date();
        return new InsurancePolicy({
            id: uuidv7(),
            tenantId: input.tenantId,
            patientId: input.patientId,
            providerName: input.providerName,
            planName: input.planName ?? null,
            policyNumber: input.policyNumber,
            memberNumber: input.memberNumber ?? null,
            groupNumber: input.groupNumber ?? null,
            isPrimary: input.isPrimary ?? false,
            startDate: input.startDate ?? null,
            endDate: input.endDate ?? null,
            metadata: input.metadata ?? null,
            createdAt: now,
            updatedAt: now,
            deletedAt: null,
        });
    }
    static reconstitute(props) {
        return new InsurancePolicy(props);
    }
    get id() {
        return this.props.id;
    }
    get patientId() {
        return this.props.patientId;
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
        if (input.providerName !== undefined)
            this.props.providerName = input.providerName;
        if (input.planName !== undefined)
            this.props.planName = input.planName;
        if (input.policyNumber !== undefined)
            this.props.policyNumber = input.policyNumber;
        if (input.memberNumber !== undefined)
            this.props.memberNumber = input.memberNumber;
        if (input.groupNumber !== undefined)
            this.props.groupNumber = input.groupNumber;
        if (input.startDate !== undefined)
            this.props.startDate = input.startDate;
        if (input.endDate !== undefined)
            this.props.endDate = input.endDate;
        if (input.metadata !== undefined)
            this.props.metadata = input.metadata;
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
//# sourceMappingURL=insurancePolicy.entity.js.map