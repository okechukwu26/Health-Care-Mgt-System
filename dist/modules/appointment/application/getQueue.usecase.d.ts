import { AppointmentRepository } from "../domain/appointment.repository";
export declare class GetQueueUsecase {
    private appointmentRepo;
    constructor(appointmentRepo: AppointmentRepository);
    execute(input: {
        tenantId: string;
        locationId: string;
        departmentId?: string;
        date?: Date;
    }): Promise<{
        waiting: import("../domain/appointment.entity").AppointmentProps[];
        inProgress: import("../domain/appointment.entity").AppointmentProps[];
    }>;
}
//# sourceMappingURL=getQueue.usecase.d.ts.map