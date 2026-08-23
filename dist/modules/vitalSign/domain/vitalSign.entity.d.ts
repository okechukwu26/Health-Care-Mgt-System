export interface VitalSignProps {
    id: string;
    tenantId: string;
    encounterId: string;
    patientId: string;
    temperature: number | null;
    pulse: number | null;
    respiration: number | null;
    systolic: number | null;
    diastolic: number | null;
    spo2: number | null;
    weightKg: number | null;
    heightCm: number | null;
    bmi: number | null;
    recordedAt: Date;
    createdAt: Date;
    deletedAt: Date | null;
}
export declare class VitalSign {
    private props;
    private constructor();
    static create(input: {
        tenantId: string;
        encounterId: string;
        patientId: string;
        temperature?: number;
        pulse?: number;
        respiration?: number;
        systolic?: number;
        diastolic?: number;
        spo2?: number;
        weightKg?: number;
        heightCm?: number;
        recordedAt?: Date;
    }): VitalSign;
    static reconstitute(props: VitalSignProps): VitalSign;
    get id(): string;
    get encounterId(): string;
    toProps(): Readonly<VitalSignProps>;
}
//# sourceMappingURL=vitalSign.entity.d.ts.map