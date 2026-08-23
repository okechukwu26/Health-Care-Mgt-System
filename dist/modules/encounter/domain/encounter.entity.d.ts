import { EncounterStatus, EncounterType } from "../../../generated/prisma/enums";
import { LocationProps } from "../../location/domain/location.entity";
import { departmentProps } from "../../department/domain/department.entity";
import { PatientProps } from "../../patient/domain/patient.entity";
import { AppointmentProps } from "../../appointment/domain/appointment.entity";
import { VitalSignProps } from "../../vitalSign/domain/vitalSign.entity";
import { DiagnosesProps } from "../../diagnoses/domain/diagnoses.entity";
export interface EncounterProps {
    id: string;
    tenantId: string;
    patientId: string;
    appointmentId: string | null;
    locationId?: string;
    departmentId?: string | null;
    clinicianId?: string;
    type: EncounterType;
    status: EncounterStatus;
    chiefComplaint?: string | null;
    history: string | null;
    examinationNotes: string | null;
    assessment: string | null;
    plan: string | null;
    followUpDate: Date | null;
    startedAt: Date;
    endedAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
    location: LocationProps | null;
    department: departmentProps | null;
    patient: PatientProps | null;
    appointment: AppointmentProps | null;
    vitalSign: VitalSignProps | null;
    diagnoses: DiagnosesProps | null;
}
export declare class Encounter {
    private props;
    private constructor();
    static create(input: {
        tenantId: string;
        patientId: string;
        appointmentId?: string | undefined;
        locationId: string | undefined;
        departmentId?: string | undefined;
        clinicianId?: string | undefined;
        type?: EncounterType | undefined;
        chiefComplaint?: string | undefined;
    }): Encounter;
    static reconstitute(props: EncounterProps): Encounter;
    get id(): string;
    get tenantId(): string;
    get patientId(): string;
    get appointmentId(): string | null;
    get locationId(): string | undefined;
    get clinicianId(): string | undefined;
    get status(): EncounterStatus;
    get location(): LocationProps | null;
    get department(): departmentProps | null;
    get patient(): PatientProps | null;
    get appointment(): AppointmentProps | null;
    get diagnoses(): DiagnosesProps | null;
    get vitalSign(): VitalSignProps | null;
    assertOpen(): void;
    updateNotes(input: {
        chiefComplaint?: string;
        history?: string;
        examinationNotes?: string;
        assessment?: string;
        plan?: string;
        followUpDate?: Date;
    }): void;
    close(): void;
    softDelete(): void;
    toProps(): Readonly<EncounterProps>;
}
//# sourceMappingURL=encounter.entity.d.ts.map