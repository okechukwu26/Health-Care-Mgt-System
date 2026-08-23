import { Prisma } from "../../../generated/prisma/client";
import { PaginatedResult } from "../../../shared/pagination";
import { Patient, PatientProps } from "../domain/patient.entity";
import { PatientRepository } from "../domain/patient.repository";
export declare class PrismaPatientRepository implements PatientRepository {
    save(patient: Patient): Promise<Patient>;
    findByEmail(email: string, tenantId: string): Promise<Patient | null>;
    findById(id: string, tenantId: string): Promise<Patient | null>;
    find(id: string, tenantId: string): Promise<PatientProps | null>;
    findByMedicalRecordNo(mrn: string, tenantId: string): Promise<Patient | null>;
    getPaginatedTenantPatients(page: number, limit: number, where: Prisma.PatientWhereInput, include: Prisma.PatientInclude): Promise<PaginatedResult<Patient[] | []>>;
    getTenantPatients(where: Prisma.PatientWhereInput, include: Prisma.PatientInclude): Promise<Readonly<PatientProps>[]>;
    private toDomain;
}
//# sourceMappingURL=prismaPatient.repository.d.ts.map