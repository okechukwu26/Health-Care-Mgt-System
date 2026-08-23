import { EmergencyContactRepository } from "../domain/emergencyContact.repository";
export declare class UpdateEmergencyContactUsecase {
    private contactRepo;
    constructor(contactRepo: EmergencyContactRepository);
    execute(id: string, tenantId: string, input: {
        fullName?: string;
        relationship?: string;
        phone?: string;
        email?: string;
        address?: string;
    }): Promise<import("../domain/emergencyContact.entity").EmergencyContact>;
    remove(id: string, tenantId: string): Promise<void>;
}
//# sourceMappingURL=updateEmergencyContact.usecase.d.ts.map