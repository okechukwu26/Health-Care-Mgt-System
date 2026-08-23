import { EmergencyContactRepository } from "../domain/emergencyContact.repository";
import { EmergencyContact } from "../domain/emergencyContact.entity";
export declare class AddEmergencyContactUsecase {
    private contactRepo;
    constructor(contactRepo: EmergencyContactRepository);
    execute(input: {
        tenantId: string;
        patientId: string;
        fullName: string;
        relationship?: string;
        phone?: string;
        email?: string;
        address?: string;
        isPrimary?: boolean;
    }): Promise<EmergencyContact>;
}
//# sourceMappingURL=addEmergencyContact.usecase.d.ts.map