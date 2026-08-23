import { AppointmentRepository } from "../domain/appointment.repository";
import { Appointment } from "../domain/appointment.entity";
export declare class WalkInUsecase {
    private appointmentRepo;
    constructor(appointmentRepo: AppointmentRepository);
    execute(input: {
        tenantId: string;
        patientId: string;
        locationId: string;
        departmentId?: string;
        clinicianId?: string;
        reason?: string;
    }): Promise<Appointment>;
}
//# sourceMappingURL=walkIn.usecase.d.ts.map