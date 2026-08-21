import { EmergencyContactRepository } from "../domain/emergencyContact.repository";
import { EmergencyContact } from "../domain/emergencyContact.entity";
import { runInTransaction } from "../../../shared/kernel/prisma";

export class AddEmergencyContactUsecase {
  constructor(private contactRepo: EmergencyContactRepository) {}

  async execute(input: {
    tenantId: string;
    patientId: string;
    fullName: string;
    relationship?: string;
    phone?: string;
    email?: string;
    address?: string;
    isPrimary?: boolean;
  }): Promise<EmergencyContact> {
    const contact = EmergencyContact.create(input);

    return runInTransaction(async () => {
      if (input.isPrimary) {
        await this.contactRepo.unsetPrimaryForPatient(input.patientId);
      }
      return this.contactRepo.create(contact);
    });
  }
}
