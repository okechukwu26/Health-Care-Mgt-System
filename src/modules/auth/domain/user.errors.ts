import { DomainError } from "../../../shared/kernel/domainError";

export class InvalidUserDataError extends DomainError {
  readonly statusCode = 400;
  readonly code = "INVALID_USER_DATA";
}

export class DuplicateEmailError extends DomainError {
  readonly statusCode = 409;
  readonly code = "DUPLICATE_EMAIL";
  constructor(email: string) {
    super(`A user with email "${email}" already exists in this tenant`);
  }
}

export class InvalidCredentialsError extends DomainError {
  readonly statusCode = 401;
  readonly code = "INVALID_CREDENTIALS";
  constructor() {
    super("Invalid email or password");
  }
}

export class UserSuspendedError extends DomainError {
  readonly statusCode = 403;
  readonly code = "USER_SUSPENDED";
  constructor() {
    super("This account has been suspended");
  }
}
export class UserNoPasswordError extends DomainError {
  readonly statusCode = 400;
  readonly code = "USER_NO_PASSWORD";
  constructor() {
    super("This account has not created a password");
  }
}
