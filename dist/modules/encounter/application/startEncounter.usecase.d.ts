import { EncounterRepository } from "../domain/encounter.repository";
import { Encounter } from "../domain/encounter.entity";
import { AppointmentRepository } from "../../appointment/domain/appointment.repository";
import { EncounterType } from "../../../generated/prisma/enums";
export declare class StartEncounterUsecase {
    private encounterRepo;
    private appointmentRepo;
    constructor(encounterRepo: EncounterRepository, appointmentRepo: AppointmentRepository);
    execute(input: {
        tenantId: string;
        patientId: string;
        appointmentId?: string | undefined;
        locationId: string;
        departmentId?: string | undefined;
        clinicianId?: string | undefined;
        type?: EncounterType | undefined;
        chiefComplaint?: string | undefined;
    }): Promise<Encounter>;
}
//# sourceMappingURL=startEncounter.usecase.d.ts.map