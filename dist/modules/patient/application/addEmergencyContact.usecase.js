import { EmergencyContact } from "../domain/emergencyContact.entity";
import { runInTransaction } from "../../../shared/kernel/prisma";
export class AddEmergencyContactUsecase {
    contactRepo;
    constructor(contactRepo) {
        this.contactRepo = contactRepo;
    }
    async execute(input) {
        const contact = EmergencyContact.create(input);
        return runInTransaction(async () => {
            if (input.isPrimary) {
                await this.contactRepo.unsetPrimaryForPatient(input.patientId);
            }
            return this.contactRepo.create(contact);
        });
    }
}
//# sourceMappingURL=addEmergencyContact.usecase.js.map