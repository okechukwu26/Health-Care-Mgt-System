import { AppointmentStatus } from "../../../generated/prisma/enums";
import { LocationProps } from "../../location/domain/location.entity";
import { departmentProps } from "../../department/domain/department.entity";
import { UserProps } from "../../auth/domain/user.entity";
export interface AppointmentProps {
    id: string;
    tenantId: string;
    patientId: string;
    locationId: string;
    departmentId: string | null;
    clinicianId: string | null;
    status: AppointmentStatus;
    reason: string | null;
    scheduledAt: Date;
    durationMinutes: number;
    checkInAt: Date | null;
    checkOutAt: Date | null;
    notes: string | null;
    metadata: any;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
    queueNumber: number | null;
    location: LocationProps | null;
    department: departmentProps | null;
    clinician: UserProps | null;
}
export declare class Appointment {
    private props;
    private constructor();
    static create(input: {
        tenantId: string;
        patientId: string;
        locationId: string;
        departmentId?: string;
        clinicianId?: string;
        reason?: string;
        scheduledAt: Date;
        durationMinutes?: number;
        notes?: string;
        metadata?: any;
    }): Appointment;
    static reconstitute(props: AppointmentProps): Appointment;
    get queueNumber(): number | null;
    get id(): string;
    get tenantId(): string;
    get patientId(): string;
    get locationId(): string;
    get departmentId(): string | null;
    get clinicianId(): string | null;
    get status(): AppointmentStatus;
    get scheduledAt(): Date;
    get durationMinutes(): number;
    get location(): LocationProps | null;
    get department(): departmentProps | null;
    get clinician(): UserProps | null;
    get endsAt(): Date;
    private assertTransition;
    confirm(): void;
    checkIn(queueNumber: number): void;
    start(): void;
    complete(): void;
    cancel(reason?: string): void;
    markNoShow(): void;
    reschedule(input: {
        scheduledAt: Date;
        durationMinutes?: number;
    }): void;
    updateDetails(input: {
        reason?: string;
        notes?: string;
        clinicianId?: string;
        departmentId?: string;
    }): void;
    softDelete(): void;
    toProps(): Readonly<AppointmentProps>;
}
//# sourceMappingURL=appointment.entity.d.ts.map