import { EncounterNotFoundError } from "../domain/encounter.errors";
import { runInTransaction } from "../../../shared/kernel/prisma";
export class CloseEncounterUsecase {
    encounterRepo;
    appointmentRepo;
    constructor(encounterRepo, appointmentRepo) {
        this.encounterRepo = encounterRepo;
        this.appointmentRepo = appointmentRepo;
    }
    async execute(id, tenantId) {
        return runInTransaction(async () => {
            const encounter = await this.encounterRepo.findById(id, tenantId);
            if (!encounter)
                throw new EncounterNotFoundError();
            encounter.close();
            const saved = await this.encounterRepo.save(encounter);
            if (encounter.appointmentId) {
                const appointment = await this.appointmentRepo.findById(encounter.appointmentId, tenantId);
                if (appointment && appointment.status === "IN_PROGRESS") {
                    appointment.complete();
                    await this.appointmentRepo.save(appointment);
                }
            }
            return saved;
        });
    }
}
//# sourceMappingURL=closeEncounter.usecase.js.map