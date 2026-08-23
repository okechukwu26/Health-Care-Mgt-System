import { Allergy } from "./allergy.entity";
export interface AllergyRepository {
    create(allergy: Allergy): Promise<Allergy>;
    update(allergy: Allergy): Promise<Allergy>;
    findById(id: string, tenantId: string): Promise<Allergy | null>;
    findActiveByPatientId(patientId: string, tenantId: string): Promise<Allergy[]>;
}
//# sourceMappingURL=allergy.repository.d.ts.map