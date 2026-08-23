import { Allergy } from "../domain/allergy.entity";
import { AllergyRepository } from "../domain/allergy.repository";
export declare class PrismaAllergyRepository implements AllergyRepository {
    create(allergy: Allergy): Promise<Allergy>;
    update(allergy: Allergy): Promise<Allergy>;
    findById(id: string, tenantId: string): Promise<Allergy | null>;
    findActiveByPatientId(patientId: string, tenantId: string): Promise<Allergy[]>;
    private toDomain;
}
//# sourceMappingURL=allergy.repository.prisma.d.ts.map