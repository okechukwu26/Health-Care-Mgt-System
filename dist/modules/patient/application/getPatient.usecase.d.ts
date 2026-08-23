import { Patient, PatientProps } from "../domain/patient.entity";
import { PatientRepository } from "../domain/patient.repository";
import { Gender, PatientStatus } from "../../../generated/prisma/client";
export declare class GetPatientUseCase {
    private repo;
    constructor(repo: PatientRepository);
    execute(id: string, tenanntId: string): Promise<PatientProps>;
    getAllPatientTenant(input: {
        tenantId: string;
        page: number;
        limit: number;
        search: string;
        status: PatientStatus;
        gender: Gender;
        locationId: string;
        createdById: string;
    }): Promise<PatientProps[] | import("../../../shared/pagination").PaginatedResult<Patient[] | []>>;
}
//# sourceMappingURL=getPatient.usecase.d.ts.map