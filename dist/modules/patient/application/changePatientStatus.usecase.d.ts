import { PatientRepository } from "../domain/patient.repository";
export declare class ChangePatientStatusUsecase {
    private patientRepo;
    constructor(patientRepo: PatientRepository);
    markInactive(id: string, tenantId: string): Promise<import("..").Patient>;
    markActive(id: string, tenantId: string): Promise<import("..").Patient>;
    markDeceased(id: string, tenantId: string): Promise<import("..").Patient>;
    deletePatient(id: string, tenantId: string): Promise<import("..").Patient>;
}
//# sourceMappingURL=changePatientStatus.usecase.d.ts.map