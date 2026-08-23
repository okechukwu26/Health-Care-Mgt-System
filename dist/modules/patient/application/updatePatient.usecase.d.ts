import { PatientRepository } from "../domain/patient.repository";
import { Gender } from "../../../generated/prisma/enums";
export declare class UpdatePatientUsecase {
    private patientRepo;
    constructor(patientRepo: PatientRepository);
    execute(id: string, tenantId: string, input: {
        firstName?: string;
        lastName?: string;
        dateOfBirth?: Date;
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
        primaryLocationId?: string;
        otherNames?: string;
    }): Promise<import("..").Patient>;
}
//# sourceMappingURL=updatePatient.usecase.d.ts.map