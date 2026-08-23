import { v7 as uuidv7 } from "uuid";
export class VitalSign {
    props;
    constructor(props) {
        this.props = props;
    }
    static create(input) {
        const now = new Date();
        // BMI computed and persisted at write time, matching the schema
        // (bmi is a stored column, not a view/getter).
        let bmi = null;
        if (input.weightKg && input.heightCm) {
            const heightM = input.heightCm / 100;
            bmi = Number((input.weightKg / (heightM * heightM)).toFixed(2));
        }
        return new VitalSign({
            id: uuidv7(),
            tenantId: input.tenantId,
            encounterId: input.encounterId,
            patientId: input.patientId,
            temperature: input.temperature ?? null,
            pulse: input.pulse ?? null,
            respiration: input.respiration ?? null,
            systolic: input.systolic ?? null,
            diastolic: input.diastolic ?? null,
            spo2: input.spo2 ?? null,
            weightKg: input.weightKg ?? null,
            heightCm: input.heightCm ?? null,
            bmi,
            recordedAt: input.recordedAt ?? now,
            createdAt: now,
            deletedAt: null,
        });
    }
    static reconstitute(props) {
        return new VitalSign(props);
    }
    get id() {
        return this.props.id;
    }
    get encounterId() {
        return this.props.encounterId;
    }
    toProps() {
        return this.props;
    }
}
//# sourceMappingURL=vitalSign.entity.js.map