import { EmergencyContact } from "../domain/emergencyContact.entity";
import { EmergencyContactRepository } from "../domain/emergencyContact.repository";
export declare class PrismaEmergencyContactRepository implements EmergencyContactRepository {
    create(contact: EmergencyContact): Promise<EmergencyContact>;
    update(contact: EmergencyContact): Promise<EmergencyContact>;
    findById(id: string, tenantId: string): Promise<EmergencyContact | null>;
    findByPatientId(patientId: string, tenantId: string): Promise<EmergencyContact[]>;
    unsetPrimaryForPatient(patientId: string, excludeContactId?: string): Promise<void>;
    private toDomain;
}
//# sourceMappingURL=emergencyContact.repository.prisma.d.ts.map