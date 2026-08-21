import { PatientRepository } from "../domain/patient.repository";
import { PatientGender } from "../domain/patient.entity";
import { PatientNotFoundError } from "../domain/patient.errors";

export class UpdatePatientUsecase {
  constructor(private patientRepo: PatientRepository) {}

  async execute(
    id: string,
    tenantId: string,
    input: {
      firstName?: string;
      lastName?: string;
      dateOfBirth?: Date;
      gender?: PatientGender;
      bloodGroup?: string;
      phone?: string;
      email?: string;
      addressLine1?: string;
      addressLine2?: string;
      city?: string;
      stateProvince?: string;
      postalCode?: string;
      country?: string;
      emergencyContactName?: string;
      emergencyContactPhone?: string;
      emergencyContactRelation?: string;
      primaryLocationId?: string;
    },
  ) {
    const patient = await this.patientRepo.findById(id, tenantId);
    if (!patient) throw new PatientNotFoundError();

    patient.updateDemographics(input);
    return this.patientRepo.update(patient);
  }
}
