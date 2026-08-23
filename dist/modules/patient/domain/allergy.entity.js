import { v7 as uuidv7 } from "uuid";
export class Allergy {
    props;
    constructor(props) {
        this.props = props;
    }
    static create(input) {
        const now = new Date();
        return new Allergy({
            id: uuidv7(),
            tenantId: input.tenantId,
            patientId: input.patientId,
            substance: input.substance,
            reaction: input.reaction ?? null,
            severity: input.severity ?? "MODERATE",
            notedAt: input.notedAt ?? now,
            isActive: true,
            createdAt: now,
            updatedAt: now,
            deletedAt: null,
        });
    }
    static reconstitute(props) {
        return new Allergy(props);
    }
    get id() {
        return this.props.id;
    }
    get patientId() {
        return this.props.patientId;
    }
    get isActive() {
        return this.props.isActive;
    }
    updateDetails(input) {
        if (input.substance !== undefined)
            this.props.substance = input.substance;
        if (input.reaction !== undefined)
            this.props.reaction = input.reaction;
        if (input.severity !== undefined)
            this.props.severity = input.severity;
        if (input.notedAt !== undefined)
            this.props.notedAt = input.notedAt;
        this.props.updatedAt = new Date();
    }
    deactivate() {
        this.props.isActive = false;
        this.props.updatedAt = new Date();
    }
    reactivate() {
        this.props.isActive = true;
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
//# sourceMappingURL=allergy.entity.js.map