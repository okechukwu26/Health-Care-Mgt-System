import { AppointmentRepository } from "../domain/appointment.repository";
export declare class GetAppointmentUsecase {
    private appointmentRepo;
    constructor(appointmentRepo: AppointmentRepository);
    getById(id: string, tenantId: string): Promise<import("../domain/appointment.entity").Appointment>;
    getForPatient(patientId: string, tenantId: string): Promise<import("../domain/appointment.entity").Appointment[]>;
    getAllTenantAppointments(input: {
        tenantId: string;
        page: number;
        limit: number;
        locationId?: string;
        departmentId?: string;
        clinicianId?: string;
        status?: string;
        fromDate?: Date;
        toDate?: Date;
    }): Promise<any>;
}
//# sourceMappingURL=getAppointment.usecase.d.ts.map