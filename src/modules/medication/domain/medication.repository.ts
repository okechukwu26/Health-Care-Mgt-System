import { Medication } from "./medication.entity";

export interface ListMedicationsOptions {
  page?: number;
  limit?: number;
  search?: string;
  isActive?: boolean;
}

export interface MedicationRepository {
  create(medication: Medication): Promise<Medication>;
  update(medication: Medication): Promise<Medication>;
  findById(id: string, tenantId: string): Promise<Medication | null>;
  findByCode(code: string, tenantId: string): Promise<Medication | null>;
  list(
    tenantId: string,
    options?: ListMedicationsOptions,
  ): Promise<Medication[]>;
}
