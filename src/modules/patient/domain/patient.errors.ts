import { DomainError } from '../../../shared/kernel/domainError';

export class InvalidPatientDataError extends DomainError {
  readonly statusCode = 400;
  readonly code = 'INVALID_PATIENT_DATA';
}

export class DuplicateMedicalRecordNoError extends DomainError {
  readonly statusCode = 409;
  readonly code = 'DUPLICATE_MEDICAL_RECORD_NO';

  constructor(medicalRecordNo: string) {
    super(`A patient with medical record number "${medicalRecordNo}" already exists`);
  }
}

export class PatientNotFoundError extends DomainError {
  readonly statusCode = 404;
  readonly code = 'PATIENT_NOT_FOUND';

  constructor(id: string) {
    super(`Patient "${id}" not found`);
  }
}
