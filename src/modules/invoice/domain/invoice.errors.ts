import { NotFoundError, BadRequestError } from "../../../errors";

export class InvoiceNotFoundError extends NotFoundError {
  constructor(message = "Invoice not found") {
    super(message);
    this.name = "InvoiceNotFoundError";
  }
}

export class InvalidInvoiceStatusTransitionError extends BadRequestError {
  constructor(from: string, to: string) {
    super(`Cannot transition invoice from ${from} to ${to}`);
    this.name = "InvalidInvoiceStatusTransitionError";
  }
}

export class InvoiceAlreadyPaidError extends BadRequestError {
  constructor(message = "Invoice is already fully paid") {
    super(message);
    this.name = "InvoiceAlreadyPaidError";
  }
}

export class InvoiceVoidedError extends BadRequestError {
  constructor(message = "Cannot perform operations on a voided invoice") {
    super(message);
    this.name = "InvoiceVoidedError";
  }
}
