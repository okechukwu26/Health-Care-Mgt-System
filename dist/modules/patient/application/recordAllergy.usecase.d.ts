import { AllergyRepository } from "../domain/allergy.repository";
import { Allergy, AllergySeverity } from "../domain/allergy.entity";
export declare class RecordAllergyUsecase {
    private allergyRepo;
    constructor(allergyRepo: AllergyRepository);
    execute(input: {
        tenantId: string;
        patientId: string;
        substance: string;
        reaction?: string;
        severity?: AllergySeverity;
        notedAt?: Date;
    }): Promise<Allergy>;
}
//# sourceMappingURL=recordAllergy.usecase.d.ts.map