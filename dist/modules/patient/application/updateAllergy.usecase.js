import { AllergyNotFoundError } from "../domain/allergy.errors";
export class UpdateAllergyUsecase {
    allergyRepo;
    constructor(allergyRepo) {
        this.allergyRepo = allergyRepo;
    }
    async execute(id, tenantId, input) {
        const allergy = await this.allergyRepo.findById(id, tenantId);
        if (!allergy)
            throw new AllergyNotFoundError();
        allergy.updateDetails(input);
        return this.allergyRepo.update(allergy);
    }
    async deactivate(id, tenantId) {
        const allergy = await this.allergyRepo.findById(id, tenantId);
        if (!allergy)
            throw new AllergyNotFoundError();
        allergy.deactivate();
        return this.allergyRepo.update(allergy);
    }
}
//# sourceMappingURL=updateAllergy.usecase.js.map