import { DiagnosesType } from "../../../generated/prisma/enums";
export interface DiagnosesProps {
    id: string;
    tenantId: string;
    encounterId: string;
    patientId: string;
    code: string | null;
    name: string;
    notes: string | null;
    isPrimary: boolean;
    type: DiagnosesType;
    diagnosedAt: Date;
    createdAt: Date;
    deletedAt: Date | null;
}
export declare class Diagnoses {
    private props;
    private constructor();
    static create(input: {
        tenantId: string;
        encounterId: string;
        patientId: string;
        code?: string;
        name: string;
        notes?: string;
        isPrimary?: boolean;
        type?: DiagnosesType;
        diagnosedAt?: Date;
    }): Diagnoses;
    static reconstitute(props: DiagnosesProps): Diagnoses;
    get id(): string;
    softDelete(): void;
    toProps(): Readonly<DiagnosesProps>;
}
//# sourceMappingURL=diagnoses.entity.d.ts.map