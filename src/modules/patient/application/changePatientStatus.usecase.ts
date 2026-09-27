import { PatientRepository } from "../domain/patient.repository";
import { PatientNotFoundError } from "../domain/patient.errors";

export class ChangePatientStatusUsecase {
  constructor(private patientRepo: PatientRepository) {}

  async markInactive(id: string, tenantId: string) {
    const patient = await this.patientRepo.findById(id, tenantId);
    if (!patient) throw new PatientNotFoundError();
    patient.markInactive();
    return this.patientRepo.save(patient);
  }

  async markActive(id: string, tenantId: string) {
    const patient = await this.patientRepo.findById(id, tenantId);
    if (!patient) throw new PatientNotFoundError();
    patient.markActive();
    return this.patientRepo.save(patient);
  }

  async markDeceased(id: string, tenantId: string) {
    const patient = await this.patientRepo.findById(id, tenantId);
    if (!patient) throw new PatientNotFoundError();
    patient.markDeceased();
    return this.patientRepo.save(patient);
  }

  async changeStatus(id: string, tenantId: string, status: "ACTIVE" | "INACTIVE" | "DECEASED") {
    if (status === "ACTIVE") return this.markActive(id, tenantId);
    if (status === "INACTIVE") return this.markInactive(id, tenantId);
    if (status === "DECEASED") return this.markDeceased(id, tenantId);
    return this.markActive(id, tenantId);
  }
  async deletePatient(id: string, tenantId: string) {
    const patient = await this.patientRepo.findById(id, tenantId);
    if (!patient) throw new PatientNotFoundError();
    patient.softDelete();
    return this.patientRepo.save(patient);
  }
}
