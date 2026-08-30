import { PatientRepository } from "../../patient/domain/patient.repository";

export class IdentifyAccountUsecase {
  constructor(private patientRepo: PatientRepository) {}

  execute(input: { email: string; password: string }) {}
}
