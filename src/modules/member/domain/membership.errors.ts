import { DomainError } from "../../../shared/kernel/domainError";

export class DuplicateMembershipError extends DomainError {
  readonly statusCode = 409;
  readonly code = "DUPLICATE_MEMBERSHIP";
  constructor() {
    super("This email or user already has a membership at this tenant");
  }
}

export class MembershipNotFoundError extends DomainError {
  readonly statusCode = 403;
  readonly code = "MEMBERSHIP_NOT_FOUND";
  constructor() {
    // Deliberately vague, same reasoning as InvalidCredentialsError —
    // don't tell an unauthorized caller whether the email exists at all,
    // just that this combination doesn't grant access.
    super("No access found for this account at this tenant");
  }
}

export class MembershipSuspendedError extends DomainError {
  readonly statusCode = 403;
  readonly code = "MEMBERSHIP_SUSPENDED";
  constructor() {
    super("Access to this tenant has been suspended");
  }
}
export class MembershipDeactivatedError extends DomainError {
  readonly statusCode = 403;
  readonly code = "MEMBERSHIP_DEACTIVATED";
  constructor() {
    super("Access to this tenant has been deactivated");
  }
}
