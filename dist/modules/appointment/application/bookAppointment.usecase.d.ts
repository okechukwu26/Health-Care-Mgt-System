import { AppointmentRepository } from "../domain/appointment.repository";
import { Appointment } from "../domain/appointment.entity";
import { UserRepository } from "../../auth/domain/user.repository";
import { DepartmentRepository } from "../../department/domain/department.repository";
import { LocationRepository } from "../../location/domain/location.repository";
import { PatientRepository } from "../../patient/domain/patient.repository";
export declare class BookAppointmentUsecase {
    private appointmentRepo;
    private userRepo;
    private departmentRepo;
    private locationRepo;
    private patientRepo;
    constructor(appointmentRepo: AppointmentRepository, userRepo: UserRepository, departmentRepo: DepartmentRepository, locationRepo: LocationRepository, patientRepo: PatientRepository);
    execute(input: {
        tenantId: string;
        patientId: string;
        locationId: string;
        departmentId?: string;
        clinicianId?: string;
        reason?: string;
        scheduledAt: Date;
        durationMinutes?: number;
        notes?: string;
    }): Promise<Appointment>;
}
//# sourceMappingURL=bookAppointment.usecase.d.ts.map