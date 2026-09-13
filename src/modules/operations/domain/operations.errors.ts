import { NotFoundError, BadRequestError } from "../../../errors";

export class OperationsNotFoundError extends NotFoundError {
  constructor(message: string = "Operation record not found") {
    super(message);
    this.name = "OperationsNotFoundError";
  }
}

export class OperationsValidationError extends BadRequestError {
  constructor(message: string = "Operation validation failed") {
    super(message);
    this.name = "OperationsValidationError";
  }
}
