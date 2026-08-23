import { AppointmentRepository } from "../domain/appointment.repository";
export declare class UpdateAppointmentDetailsUsecase {
    private appointmentRepo;
    constructor(appointmentRepo: AppointmentRepository);
    execute(id: string, tenantId: string, input: {
        reason?: string;
        notes?: string;
        clinicianId?: string;
        departmentId?: string;
    }): Promise<import("../domain/appointment.entity").Appointment>;
}
//# sourceMappingURL=updateAppointmentDetails.usecase.d.ts.map