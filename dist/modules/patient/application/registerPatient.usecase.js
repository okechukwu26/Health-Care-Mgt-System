// import { Patient, Sex, Gender } from '../domain/patient.entity';
// import { PatientRepository } from '../domain/patient.repository';
// import { DuplicateMedicalRecordNoError } from '../domain/patient.errors';
// import { eventBus } from '../../../shared/kernel/eventBus';
import { Patient } from "../domain/patient.entity";
import { DuplicateMrnError } from "../domain/patient.errors";
import { generateMrn } from "../domain/mrn.generator";
import { BadRequestError } from "../../../errors";
export class RegisterPatientUsecase {
    patientRepo;
    locationRepo;
    constructor(patientRepo, locationRepo) {
        this.patientRepo = patientRepo;
        this.locationRepo = locationRepo;
    }
    async execute(input) {
        const mrn = await generateMrn(input.tenantId);
        let possibleDuplicateEmail = false;
        if (input.email) {
            const existingByEmail = await this.patientRepo.findByEmail(input.email, input.tenantId);
            possibleDuplicateEmail = !!existingByEmail;
        }
        try {
            const location = await this.locationRepo.findLocationById(input.primaryLocationId, input.tenantId);
            if (!location) {
                throw new BadRequestError("location not found");
            }
            const patient = Patient.create({ ...input, medicalRecordNo: mrn });
            const saved = await this.patientRepo.save(patient);
            return { patient: saved, possibleDuplicateEmail };
        }
        catch (err) {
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
//# sourceMappingURL=registerPatient.usecase.js.map