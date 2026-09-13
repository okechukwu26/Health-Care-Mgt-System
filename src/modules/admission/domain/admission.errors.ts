import { NotFoundError, BadRequestError } from "../../../errors";

export class AdmissionNotFoundError extends NotFoundError {
  constructor(message = "Admission record not found") {
    super(message);
    this.name = "AdmissionNotFoundError";
  }
}

export class PatientAlreadyAdmittedError extends BadRequestError {
  constructor(message = "Patient already has an active admission") {
    super(message);
    this.name = "PatientAlreadyAdmittedError";
  }
}

export class InvalidAdmissionStatusTransitionError extends BadRequestError {
  constructor(from: string, to: string) {
    super(`Cannot transition admission status from ${from} to ${to}`);
    this.name = "InvalidAdmissionStatusTransitionError";
  }
}

export class AdmissionAlreadyDischargedError extends BadRequestError {
  constructor(message = "Admission is already discharged") {
    super(message);
    this.name = "AdmissionAlreadyDischargedError";
  }
}
