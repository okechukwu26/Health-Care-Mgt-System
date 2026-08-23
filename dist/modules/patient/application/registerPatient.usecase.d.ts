import { PatientRepository } from "../domain/patient.repository";
import { Patient } from "../domain/patient.entity";
import { Gender, PatientStatus } from "../../../generated/prisma/enums";
import { LocationRepository } from "../../location/domain/location.repository";
export interface RegisterPatientResult {
    patient: Patient;
    possibleDuplicateEmail: boolean;
}
export declare class RegisterPatientUsecase {
    private patientRepo;
    private locationRepo;
    constructor(patientRepo: PatientRepository, locationRepo: LocationRepository);
    execute(input: {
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
    }): Promise<RegisterPatientResult>;
}
//# sourceMappingURL=registerPatient.usecase.d.ts.map