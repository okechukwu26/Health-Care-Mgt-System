import { AllergyRepository } from "../domain/allergy.repository";
import { AllergySeverity } from "../domain/allergy.entity";
import { AllergyNotFoundError } from "../domain/allergy.errors";

export class UpdateAllergyUsecase {
  constructor(private allergyRepo: AllergyRepository) {}

  async execute(
    id: string,
    tenantId: string,
    input: {
      substance?: string;
      reaction?: string;
      severity?: AllergySeverity;
      notedAt?: Date;
    },
  ) {
    const allergy = await this.allergyRepo.findById(id, tenantId);
    if (!allergy) throw new AllergyNotFoundError();

    allergy.updateDetails(input);
    return this.allergyRepo.update(allergy);
  }

  async deactivate(id: string, tenantId: string) {
    const allergy = await this.allergyRepo.findById(id, tenantId);
    if (!allergy) throw new AllergyNotFoundError();

    allergy.deactivate();
    return this.allergyRepo.update(allergy);
  }
}
