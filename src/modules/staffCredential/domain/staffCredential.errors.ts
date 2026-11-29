import { BaseError } from "../../../errors";

export class CredentialAlreadyReviewedError extends BaseError {
  constructor() {
    super("This credential has already been reviewed", "Bad Request", 400);
  }
}

export class CannotDeleteReviewedCredentialError extends BaseError {
  constructor() {
    super(
      "Cannot delete a credential that has already been approved or rejected",
      "Bad Request",
      400,
    );
  }
}

export class CredentialNotFoundError extends BaseError {
  constructor() {
    super("Staff credential not found", "Not Found", 404);
  }
}
