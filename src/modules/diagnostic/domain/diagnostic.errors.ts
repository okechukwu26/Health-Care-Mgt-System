import { NotFoundError, BadRequestError } from "../../../errors";

export class DiagnosticNotFoundError extends NotFoundError {
  constructor(message: string = "Diagnostic record not found") {
    super(message);
    this.name = "DiagnosticNotFoundError";
  }
}

export class DiagnosticValidationError extends BadRequestError {
  constructor(message: string = "Diagnostic validation failed") {
    super(message);
    this.name = "DiagnosticValidationError";
  }
}
