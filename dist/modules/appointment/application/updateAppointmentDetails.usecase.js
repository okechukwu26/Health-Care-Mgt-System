import { AppointmentNotFoundError } from "../domain/appointment.errors";
export class UpdateAppointmentDetailsUsecase {
    appointmentRepo;
    constructor(appointmentRepo) {
        this.appointmentRepo = appointmentRepo;
    }
    async execute(id, tenantId, input) {
        const appointment = await this.appointmentRepo.findById(id, tenantId);
        if (!appointment)
            throw new AppointmentNotFoundError();
        appointment.updateDetails(input);
        return this.appointmentRepo.save(appointment);
    }
}
//# sourceMappingURL=updateAppointmentDetails.usecase.js.map