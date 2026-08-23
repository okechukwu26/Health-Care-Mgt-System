import { AppointmentRepository } from "../domain/appointment.repository";
export declare class RescheduleAppointmentUsecase {
    private appointmentRepo;
    constructor(appointmentRepo: AppointmentRepository);
    execute(id: string, tenantId: string, input: {
        scheduledAt: Date;
        durationMinutes?: number;
    }): Promise<import("../domain/appointment.entity").Appointment>;
}
//# sourceMappingURL=rescheduleAppointment.usecase.d.ts.map