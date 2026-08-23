import { Encounter } from "../domain/encounter.entity";
import { AppointmentNotFoundError } from "../../appointment/domain/appointment.errors";
export class StartEncounterUsecase {
    encounterRepo;
    appointmentRepo;
    constructor(encounterRepo, appointmentRepo) {
        this.encounterRepo = encounterRepo;
        this.appointmentRepo = appointmentRepo;
    }
    async execute(input) {
        if (input.appointmentId) {
            const appointment = await this.appointmentRepo.findById(input.appointmentId, input.tenantId);
            if (!appointment) {
                throw new AppointmentNotFoundError();
            }
            const existing = await this.encounterRepo.findByAppointmentId(input.appointmentId, input.tenantId);
            if (existing)
                return existing;
            if (appointment && appointment.status === "CHECKED_IN") {
                appointment.start();
                await this.appointmentRepo.save(appointment);
            }
        }
        const encounter = Encounter.create(input);
        return this.encounterRepo.save(encounter);
    }
}
//# sourceMappingURL=startEncounter.usecase.js.map