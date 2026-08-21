import { EmergencyContactRepository } from "../domain/emergencyContact.repository";
import { EmergencyContactNotFoundError } from "../domain/emergencyContact.errors";

export class UpdateEmergencyContactUsecase {
  constructor(private contactRepo: EmergencyContactRepository) {}

  async execute(
    id: string,
    tenantId: string,
    input: {
      fullName?: string;
      relationship?: string;
      phone?: string;
      email?: string;
      address?: string;
    },
  ) {
    const contact = await this.contactRepo.findById(id, tenantId);
    if (!contact) throw new EmergencyContactNotFoundError();

    contact.updateDetails(input);
    return this.contactRepo.update(contact);
  }

  async remove(id: string, tenantId: string) {
    const contact = await this.contactRepo.findById(id, tenantId);
    if (!contact) throw new EmergencyContactNotFoundError();

    contact.softDelete();
    await this.contactRepo.update(contact);
  }
}
