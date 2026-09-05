import { DomainError } from "../../../shared/kernel/domainError";

export class InviteNotFoundError extends DomainError {
  readonly statusCode = 404;
  readonly code = "INVITE_NOT_FOUND";
  constructor() {
    super("Invite not found or has already been used");
  }
}

export class InviteExpiredError extends DomainError {
  readonly statusCode = 410;
  readonly code = "INVITE_EXPIRED";
  constructor() {
    super("This invite link has expired — ask the sender to send a new one");
  }
}

export class InviteAlreadyAcceptedError extends DomainError {
  readonly statusCode = 409;
  readonly code = "INVITE_ALREADY_ACCEPTED";
  constructor() {
    super("This invite has already been accepted");
  }
}
export class InviteNotResendableError extends DomainError {
  readonly statusCode = 409;
  readonly code = "INVITE_NOT_RESENDABLE";

  constructor(status: string) {
    super(InviteNotResendableError.messageFor(status));
  }

  private static messageFor(status: string): string {
    switch (status) {
      case "ACCEPTED":
        return "This invite has already been accepted and cannot be resent.";
      case "REVOKED":
        return "This invite has been revoked and cannot be resent.";
      case "EXPIRED":
        return "This invite has expired. Send a new invite instead.";
      default:
        return `This invite cannot be resent (current status: ${status}).`;
    }
  }
}

export class InviteRevokedError extends DomainError {
  readonly statusCode = 410;
  readonly code = "INVITE_REVOKED";
  constructor() {
    super("This invite has been revoked");
  }
}
export class InviteRejectedError extends DomainError {
  readonly statusCode = 410;
  readonly code = "INVITE_REJECTED";
  constructor() {
    super("This invite has been rejected");
  }
}

export class DuplicatePendingInviteError extends DomainError {
  readonly statusCode = 409;
  readonly code = "DUPLICATE_PENDING_INVITE";
  constructor(email: string) {
    super(`A pending invite for "${email}" already exists at this tenant`);
  }
}

export class InviteNotPendingError extends DomainError {
  readonly statusCode = 409;
  readonly code = "INVITE_NOT_PENDING";
  constructor(status: string) {
    super(
      `Cannot perform this action — invite is already ${status.toLowerCase()}`,
    );
  }
}

export class UnauthorizedInviteRevokeError extends DomainError {
  readonly statusCode = 403;
  readonly code = "UNAUTHORIZED_INVITE_REVOKE";
  constructor() {
    super("Only the sender or a tenant admin can revoke an invite");
  }
}
