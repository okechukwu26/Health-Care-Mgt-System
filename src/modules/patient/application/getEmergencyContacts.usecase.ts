import { EmergencyContactRepository } from "../domain/emergencyContact.repository";

export class GetEmergencyContactsUsecase {
  constructor(private contactRepo: EmergencyContactRepository) {}

  async getForPatient(patientId: string, tenantId: string) {
    return this.contactRepo.findByPatientId(patientId, tenantId);
  }
}
