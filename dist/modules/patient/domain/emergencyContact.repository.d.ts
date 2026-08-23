import { EmergencyContact } from "./emergencyContact.entity";
export interface EmergencyContactRepository {
    create(contact: EmergencyContact): Promise<EmergencyContact>;
    update(contact: EmergencyContact): Promise<EmergencyContact>;
    findById(id: string, tenantId: string): Promise<EmergencyContact | null>;
    findByPatientId(patientId: string, tenantId: string): Promise<EmergencyContact[]>;
    unsetPrimaryForPatient(patientId: string, excludeContactId?: string): Promise<void>;
}
//# sourceMappingURL=emergencyContact.repository.d.ts.map