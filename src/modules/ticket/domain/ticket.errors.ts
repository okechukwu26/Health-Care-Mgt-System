import { DomainError } from "../../../shared/kernel/domainError";

export class TicketNotFoundError extends DomainError {
  readonly statusCode = 404;
  readonly code = "TICKET_NOT_FOUND";
  constructor(id?: string) {
    super(id ? `Ticket ${id} not found` : "Ticket not found");
  }
}

export class TicketAccessDeniedError extends DomainError {
  readonly statusCode = 403;
  readonly code = "TICKET_ACCESS_DENIED";
  constructor(message = "You do not have access to this ticket") {
    super(message);
  }
}

export class TicketValidationError extends DomainError {
  readonly statusCode = 400;
  readonly code = "TICKET_VALIDATION_ERROR";
}

export class TicketReopenWindowExpiredError extends DomainError {
  readonly statusCode = 400;
  readonly code = "TICKET_REOPEN_WINDOW_EXPIRED";
  constructor() {
    super("Resolved tickets can only be reopened within 7 days of resolution");
  }
}
