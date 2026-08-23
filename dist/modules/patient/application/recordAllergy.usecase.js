import { Allergy } from "../domain/allergy.entity";
export class RecordAllergyUsecase {
    allergyRepo;
    constructor(allergyRepo) {
        this.allergyRepo = allergyRepo;
    }
    async execute(input) {
        const allergy = Allergy.create(input);
        return this.allergyRepo.create(allergy);
    }
}
//# sourceMappingURL=recordAllergy.usecase.js.map