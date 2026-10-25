import { PatientRepository } from "../domain/patient.repository";
import { PatientNotFoundError } from "../domain/patient.errors";
import { Gender, Sex } from "../../../generated/prisma/enums";

export class UpdatePatientUsecase {
  constructor(private patientRepo: PatientRepository) {}

  async execute(
    id: string,
    tenantId: string,
    input: {
      firstName?: string;
      lastName?: string;
      dateOfBirth?: Date;
      sex?: Sex;
      gender?: Gender;
      bloodGroup?: string;
      phone?: string;
      email?: string;
      address?: string;
      addressLine2?: string;
      city?: string;
      stateProvince?: string;
      postalCode?: string;
      country?: string;
      nationality?: string;
      language?: string;
      religion?: string;
      patientImage?: string;
      primaryLocationId?: string;
      otherNames?: string;
      maritalStatus?: string;
      genotype?: string;
    },
  ) {
    const patient = await this.patientRepo.findById(id, tenantId);
    if (!patient) throw new PatientNotFoundError();

    patient.updateDemographics(input);
    return this.patientRepo.save(patient);
  }
}
