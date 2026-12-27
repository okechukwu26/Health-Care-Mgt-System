import { BaseError } from "../../../errors";

export class CredentialAlreadyReviewedError extends BaseError {
  constructor() {
    super("This credential has already been reviewed", "Bad Request", 400);
  }
}

export class CannotDeleteApprovedCredentialError extends BaseError {
  constructor() {
    super("Cannot delete a credential that has already been approved", "Bad Request", 400);
  }
}

export class CannotSelfApproveCredentialError extends BaseError {
  constructor() {
    super("You cannot approve or reject your own credential", "Forbidden", 403);
  }
}

export class CredentialNotFoundError extends BaseError {
  constructor() {
    super("Staff credential not found", "Not Found", 404);
  }
}
