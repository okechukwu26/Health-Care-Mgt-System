import { DomainError } from "../../../shared/kernel/domainError";
export class InvalidUserDataError extends DomainError {
    statusCode = 400;
    code = "INVALID_USER_DATA";
}
export class DuplicateEmailError extends DomainError {
    statusCode = 409;
    code = "DUPLICATE_EMAIL";
    constructor(email) {
        super(`A user with email "${email}" already exists in this tenant`);
    }
}
export class InvalidCredentialsError extends DomainError {
    statusCode = 401;
    code = "INVALID_CREDENTIALS";
    constructor() {
        super("Invalid email or password");
    }
}
export class UserSuspendedError extends DomainError {
    statusCode = 403;
    code = "USER_SUSPENDED";
    constructor() {
        super("This account has been suspended");
    }
}
export class UserNoPasswordError extends DomainError {
    statusCode = 400;
    code = "USER_NO_PASSWORD";
    constructor() {
        super("This account has not created a password");
    }
}
//# sourceMappingURL=user.errors.js.map