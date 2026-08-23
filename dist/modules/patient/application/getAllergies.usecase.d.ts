import { AllergyRepository } from "../domain/allergy.repository";
export declare class GetAllergiesUsecase {
    private allergyRepo;
    constructor(allergyRepo: AllergyRepository);
    getActiveForPatient(patientId: string, tenantId: string): Promise<import("../domain/allergy.entity").Allergy[]>;
}
//# sourceMappingURL=getAllergies.usecase.d.ts.map