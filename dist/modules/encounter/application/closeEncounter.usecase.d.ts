import { EncounterRepository } from "../domain/encounter.repository";
import { AppointmentRepository } from "../../appointment/domain/appointment.repository";
export declare class CloseEncounterUsecase {
    private encounterRepo;
    private appointmentRepo;
    constructor(encounterRepo: EncounterRepository, appointmentRepo: AppointmentRepository);
    execute(id: string, tenantId: string): Promise<import("../domain/encounter.entity").Encounter>;
}
//# sourceMappingURL=closeEncounter.usecase.d.ts.map