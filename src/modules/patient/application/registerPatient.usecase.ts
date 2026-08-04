import { Patient, Sex, Gender } from '../domain/patient.entity';
import { PatientRepository } from '../domain/patient.repository';
import { DuplicateMedicalRecordNoError } from '../domain/patient.errors';
import { eventBus } from '../../../shared/kernel/eventBus';

export interface RegisterPatientInput {
  tenantId: string;
  medicalRecordNo: string;
  firstName: string;
  lastName: string;
  sex?: Sex;
  gender?: Gender;
  dateOfBirth?: Date;
}

export class RegisterPatientUseCase {
  constructor(private repo: PatientRepository) {}

  async execute(input: RegisterPatientInput): Promise<Patient> {
    const existing = await this.repo.findByMedicalRecordNo(input.medicalRecordNo);
    if (existing) {
      throw new DuplicateMedicalRecordNoError(input.medicalRecordNo);
    }

    const patient = Patient.create(input);
    await this.repo.save(patient);

    // Other modules (e.g. finance opening a patient ledger, notifications
    // sending a welcome message) react to this without patient knowing they exist.
    eventBus.emit('patient.registered', { patientId: patient.id });

    return patient;
  }
}
