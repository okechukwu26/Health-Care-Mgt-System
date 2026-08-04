import { Patient } from '../domain/patient.entity';
import { PatientRepository } from '../domain/patient.repository';
import { PatientNotFoundError } from '../domain/patient.errors';

export class GetPatientUseCase {
  constructor(private repo: PatientRepository) {}

  async execute(id: string): Promise<Patient> {
    const patient = await this.repo.findById(id);
    if (!patient) throw new PatientNotFoundError(id);
    return patient;
  }
}
