import { BadRequestError } from "../../../errors";

export class PatientAccountNotFoundError extends BadRequestError {
  constructor(identifier?: string) {
    super(`Patient account  not found`);
    this.name = "PatientAccountNotFoundError";
  }
}

export class DuplicatePatientAccountEmailError extends BadRequestError {
  constructor(email: string) {
    super(`A patient account with email ${email} already exists`);
    this.name = "DuplicatePatientAccountEmailError";
  }
}

export class PatientAccountAlreadyExistsError extends BadRequestError {
  constructor(patientId: string) {
    super(`Patient ${patientId} already has an account`);
    this.name = "PatientAccountAlreadyExistsError";
  }
}

export class InvalidCredentialsError extends BadRequestError {
  constructor() {
    super("Invalid email or password");
    this.name = "InvalidCredentialsError";
  }
}
