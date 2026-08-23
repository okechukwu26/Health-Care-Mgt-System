import { Prisma } from "../../../generated/prisma/client";
import { PaginatedResult } from "../../../shared/pagination";
import { Encounter, EncounterProps } from "./encounter.entity";
export interface EncounterRepository {
    save(encounter: Encounter): Promise<Encounter>;
    findById(id: string, tenantId: string): Promise<Encounter | null>;
    find(id: string, tenantId: string): Promise<EncounterProps | null>;
    findByAppointmentId(appointmentId: string, tenantId: string): Promise<Encounter | null>;
    getPatientEncounters(patientId: string, tenantId: string): Promise<Encounter[]>;
    getPaginatedTenantEncounters(page: number, limit: number, where: Prisma.EncounterWhereInput, include: Prisma.EncounterSelect): Promise<PaginatedResult<Encounter[] | []>>;
    getTenantEncounters(where: Prisma.EncounterWhereInput, include: Prisma.EncounterInclude): Promise<EncounterProps[] | []>;
}
//# sourceMappingURL=encounter.repository.d.ts.map