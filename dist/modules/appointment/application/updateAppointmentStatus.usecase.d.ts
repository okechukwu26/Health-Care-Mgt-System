import { AppointmentRepository } from "../domain/appointment.repository";
export declare class UpdateAppointmentStatusUsecase {
    private appointmentRepo;
    constructor(appointmentRepo: AppointmentRepository);
    private loadOrThrow;
    confirm(id: string, tenantId: string): Promise<import("../domain/appointment.entity").Appointment>;
    checkIn(id: string, tenantId: string): Promise<import("../domain/appointment.entity").Appointment>;
    start(id: string, tenantId: string): Promise<import("../domain/appointment.entity").Appointment>;
    complete(id: string, tenantId: string): Promise<import("../domain/appointment.entity").Appointment>;
    cancel(id: string, tenantId: string, reason?: string): Promise<import("../domain/appointment.entity").Appointment>;
    markNoShow(id: string, tenantId: string): Promise<import("../domain/appointment.entity").Appointment>;
}
//# sourceMappingURL=updateAppointmentStatus.usecase.d.ts.map