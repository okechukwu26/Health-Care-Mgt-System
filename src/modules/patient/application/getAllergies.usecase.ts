import { AllergyRepository } from "../domain/allergy.repository";

export class GetAllergiesUsecase {
  constructor(private allergyRepo: AllergyRepository) {}

  async getActiveForPatient(patientId: string, tenantId: string) {
    return this.allergyRepo.findActiveByPatientId(patientId, tenantId);
  }
}
