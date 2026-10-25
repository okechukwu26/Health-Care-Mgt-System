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
import { Patient, PatientProps } from "../domain/patient.entity";
import { DuplicateMrnError } from "../domain/patient.errors";
import {
  Gender,
  LimitKey,
  PatientStatus,
  Sex,
} from "../../../generated/prisma/enums";
import { generateMrn } from "../domain/mrn.generator";
import { LocationRepository } from "../../location/domain/location.repository";
import { BadRequestError } from "../../../errors";
import { SubscriptionEntitlementService } from "../../subscription/domain/subscriptionEntitlement.service";
export interface RegisterPatientResult {
  patient: PatientProps;
  possibleDuplicateEmail: boolean;
}
export class RegisterPatientUsecase {
  constructor(
    private patientRepo: PatientRepository,
    private locationRepo: LocationRepository,
    private subscriptionEntitlementServiceRepo: SubscriptionEntitlementService,
  ) { }

  async execute(input: {
    tenantId: string;
    medicalRecordNo: string;
    firstName: string;
    lastName: string;
    dateOfBirth?: Date;
    sex?: Sex;
    gender?: Gender;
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
    patientImage?: string;
    primaryLocationId?: string;
    registeredByMembershipId: string;
    status?: PatientStatus;
  }): Promise<RegisterPatientResult> {
    await this.subscriptionEntitlementServiceRepo.check({
      tenantId: input.tenantId,
      limitKey: LimitKey.MAX_PATIENTS,
    });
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
      if (input.primaryLocationId) {
        const location = await this.locationRepo.findLocationById(
          input.primaryLocationId,
          input.tenantId,
        );
        if (!location) {
          throw new BadRequestError("location not found");
        }
      }

      const patient = Patient.create({ ...input, medicalRecordNo: mrn });
      const saved = await this.patientRepo.save(patient);

      return { patient: saved.toProps(), possibleDuplicateEmail };
    } catch (err) {
      if (err instanceof DuplicateMrnError) {
        const retryMrn = await generateMrn(input.tenantId);
        const patient = Patient.create({
          ...input,
          medicalRecordNo: retryMrn,
        });
        const saved = await this.patientRepo.save(patient);
        return { patient: saved.toProps(), possibleDuplicateEmail };
      }
      throw err;
    }
  }
}
