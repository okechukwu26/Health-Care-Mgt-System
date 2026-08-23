import { v7 as uuidv7 } from "uuid";
export class Diagnoses {
    props;
    constructor(props) {
        this.props = props;
    }
    static create(input) {
        const now = new Date();
        return new Diagnoses({
            id: uuidv7(),
            tenantId: input.tenantId,
            encounterId: input.encounterId,
            patientId: input.patientId,
            code: input.code ?? null,
            name: input.name,
            notes: input.notes ?? null,
            isPrimary: input.isPrimary ?? false,
            type: input.type ?? "PROVISIONAL",
            diagnosedAt: input.diagnosedAt ?? now,
            createdAt: now,
            deletedAt: null,
        });
    }
    static reconstitute(props) {
        return new Diagnoses(props);
    }
    get id() {
        return this.props.id;
    }
    softDelete() {
        this.props.deletedAt = new Date();
    }
    toProps() {
        return this.props;
    }
}
//# sourceMappingURL=diagnoses.entity.js.map