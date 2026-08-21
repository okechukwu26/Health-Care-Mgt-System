// import { Patient, Sex, Gender } from '../domain/patient.entity';
// import { PatientRepository } from '../domain/patient.repository';
// import { DuplicateMedicalRecordNoError } from '../domain/patient.errors';
// import { eventBus } from '../../../shared/kernel/eventBus';

// export interface RegisterPatientInput {
//   tenantId: string;
//   medicalRecordNo: string;
//   firstName: string;
//   lastName: string;
//   sex?: Sex;
//   gender?: Gender;
//   dateOfBirth?: Date;
// }

// export class RegisterPatientUseCase {
//   constructor(private repo: PatientRepository) {}

//   async execute(input: RegisterPatientInput): Promise<Patient> {
//     const existing = await this.repo.findByMedicalRecordNo(input.medicalRecordNo);
//     if (existing) {
//       throw new DuplicateMedicalRecordNoError(input.medicalRecordNo);
//     }

//     const patient = Patient.create(input);
//     await this.repo.save(patient);

//     // Other modules (e.g. finance opening a patient ledger, notifications
//     // sending a welcome message) react to this without patient knowing they exist.
//     eventBus.emit('patient.registered', { patientId: patient.id });

//     return patient;
//   }
// }
import { PatientRepository } from "../domain/patient.repository";
import { Patient } from "../domain/patient.entity";
import { DuplicateMrnError } from "../domain/patient.errors";
import { Gender, PatientStatus } from "../../../generated/prisma/enums";
import { generateMrn } from "../domain/mrn.generator";
import { LocationRepository } from "../../location/domain/location.repository";
import { BadRequestError } from "../../../errors";
export interface RegisterPatientResult {
  patient: Patient;
  possibleDuplicateEmail: boolean;
}
export class RegisterPatientUsecase {
  constructor(
    private patientRepo: PatientRepository,
    private locationRepo: LocationRepository,
  ) {}

  async execute(input: {
    tenantId: string;
    medicalRecordNo: string;
    firstName: string;
    lastName: string;
    dateOfBirth: Date;
    gender: Gender;
    bloodGroup?: string;
    otherNames?: string;
    maritalStatus?: string;
    genotype?: string;
    phone?: string;
    email?: string;
    address?: string;
    nationality?: string;
    language?: string;
    religion?: string;
    city?: string;
    stateProvince?: string;
    postalCode?: string;
    country?: string;
    primaryLocationId: string;
    registeredByMembershipId: string;
    status: PatientStatus;
  }): Promise<RegisterPatientResult> {
    const mrn = await generateMrn(input.tenantId);
    let possibleDuplicateEmail = false;
    if (input.email) {
      const existingByEmail = await this.patientRepo.findByEmail(
        input.email,
        input.tenantId,
      );
      possibleDuplicateEmail = !!existingByEmail;
    }
    try {
      const location = await this.locationRepo.findLocationById(
        input.primaryLocationId,
        input.tenantId,
      );
      if (!location) {
        throw new BadRequestError("location not found");
      }

      const patient = Patient.create({ ...input, medicalRecordNo: mrn });
      const saved = await this.patientRepo.save(patient);

      return { patient: saved, possibleDuplicateEmail };
    } catch (err) {
      if (err instanceof DuplicateMrnError) {
        const retryMrn = await generateMrn(input.tenantId);
        const patient = Patient.create({
          ...input,
          medicalRecordNo: retryMrn,
        });
        const saved = await this.patientRepo.save(patient);
        return { patient: saved, possibleDuplicateEmail };
      }
      throw err;
    }
  }
}
