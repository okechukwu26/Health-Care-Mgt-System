import { EmergencyContactNotFoundError } from "../domain/emergencyContact.errors";
export class UpdateEmergencyContactUsecase {
    contactRepo;
    constructor(contactRepo) {
        this.contactRepo = contactRepo;
    }
    async execute(id, tenantId, input) {
        const contact = await this.contactRepo.findById(id, tenantId);
        if (!contact)
            throw new EmergencyContactNotFoundError();
        contact.updateDetails(input);
        return this.contactRepo.update(contact);
    }
    async remove(id, tenantId) {
        const contact = await this.contactRepo.findById(id, tenantId);
        if (!contact)
            throw new EmergencyContactNotFoundError();
        contact.softDelete();
        await this.contactRepo.update(contact);
    }
}
//# sourceMappingURL=updateEmergencyContact.usecase.js.map