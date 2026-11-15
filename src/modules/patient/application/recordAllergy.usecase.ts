import { BadRequestError } from "../../../errors";
import { AllergyRepository } from "../domain/allergy.repository";
import { Allergy, AllergySeverity } from "../domain/allergy.entity";

export class RecordAllergyUsecase {
  constructor(private allergyRepo: AllergyRepository) {}

  async execute(input: {
    tenantId: string;
    patientId: string;
    substance: string;
    reaction?: string;
    severity?: AllergySeverity;
    notedAt?: Date;
  }): Promise<Allergy> {
    const existing = await this.allergyRepo.findByPatientAndSubstance(
      input.patientId,
      input.substance,
      input.tenantId,
    );
    if (existing && existing.isActive) {
      throw new BadRequestError(
        `Patient already has an active allergy record for "${input.substance}"`,
      );
    }
    const allergy = Allergy.create(input);
    return this.allergyRepo.create(allergy);
  }
}
