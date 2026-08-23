import { EmergencyContactRepository } from "../domain/emergencyContact.repository";
export declare class GetEmergencyContactsUsecase {
    private contactRepo;
    constructor(contactRepo: EmergencyContactRepository);
    getForPatient(patientId: string, tenantId: string): Promise<import("../domain/emergencyContact.entity").EmergencyContact[]>;
}
//# sourceMappingURL=getEmergencyContacts.usecase.d.ts.map