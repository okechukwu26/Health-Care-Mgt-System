import { Patient } from './patient.entity';

// Application code depends on this interface only — never on Prisma directly.
// This is what makes the use-cases testable with an in-memory fake.
export interface PatientRepository {
  findById(id: string): Promise<Patient | null>;
  findByMedicalRecordNo(medicalRecordNo: string): Promise<Patient | null>;
  save(patient: Patient): Promise<void>;
}
