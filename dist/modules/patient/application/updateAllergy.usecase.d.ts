import { AllergyRepository } from "../domain/allergy.repository";
import { AllergySeverity } from "../domain/allergy.entity";
export declare class UpdateAllergyUsecase {
    private allergyRepo;
    constructor(allergyRepo: AllergyRepository);
    execute(id: string, tenantId: string, input: {
        substance?: string;
        reaction?: string;
        severity?: AllergySeverity;
        notedAt?: Date;
    }): Promise<import("../domain/allergy.entity").Allergy>;
    deactivate(id: string, tenantId: string): Promise<import("../domain/allergy.entity").Allergy>;
}
//# sourceMappingURL=updateAllergy.usecase.d.ts.map