import { Allergy } from "./allergy.entity";

export interface AllergyRepository {
  create(allergy: Allergy): Promise<Allergy>;
  update(allergy: Allergy): Promise<Allergy>;
  findById(id: string, tenantId: string): Promise<Allergy | null>;
  findByPatientAndSubstance(
    patientId: string,
    substance: string,
    tenantId: string,
  ): Promise<Allergy | null>;
  findActiveByPatientId(
    patientId: string,
    tenantId: string,
  ): Promise<Allergy[]>;
}
