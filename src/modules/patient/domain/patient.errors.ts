export class PatientNotFoundError extends Error {
  constructor() {
    super("patient not found");
    this.name = "PatientNotFoundError";
  }
}

export class DuplicateMrnError extends Error {
  constructor() {
    super("a patient with this MRN already exists for this tenant");
    this.name = "DuplicateMrnError";
  }
}

export class PatientAlreadyDeceasedError extends Error {
  constructor() {
    super("patient is already marked as deceased");
    this.name = "PatientAlreadyDeceasedError";
  }
}

export class PatientTransferredOutError extends BadRequestError {
  constructor() {
    super("patient has been transferred to another facility and is read-only");
    this.name = "PatientTransferredOutError";
  }
}
import { BadRequestError } from "../../../errors";
