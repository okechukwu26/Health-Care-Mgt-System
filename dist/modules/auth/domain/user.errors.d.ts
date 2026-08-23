import { DomainError } from "../../../shared/kernel/domainError";
export declare class InvalidUserDataError extends DomainError {
    readonly statusCode = 400;
    readonly code = "INVALID_USER_DATA";
}
export declare class DuplicateEmailError extends DomainError {
    readonly statusCode = 409;
    readonly code = "DUPLICATE_EMAIL";
    constructor(email: string);
}
export declare class InvalidCredentialsError extends DomainError {
    readonly statusCode = 401;
    readonly code = "INVALID_CREDENTIALS";
    constructor();
}
export declare class UserSuspendedError extends DomainError {
    readonly statusCode = 403;
    readonly code = "USER_SUSPENDED";
    constructor();
}
export declare class UserNoPasswordError extends DomainError {
    readonly statusCode = 400;
    readonly code = "USER_NO_PASSWORD";
    constructor();
}
//# sourceMappingURL=user.errors.d.ts.map