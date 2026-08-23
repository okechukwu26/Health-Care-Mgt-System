import { DomainError } from "../../../shared/kernel/domainError";
export declare class InviteNotFoundError extends DomainError {
    readonly statusCode = 404;
    readonly code = "INVITE_NOT_FOUND";
    constructor();
}
export declare class InviteExpiredError extends DomainError {
    readonly statusCode = 410;
    readonly code = "INVITE_EXPIRED";
    constructor();
}
export declare class InviteAlreadyAcceptedError extends DomainError {
    readonly statusCode = 409;
    readonly code = "INVITE_ALREADY_ACCEPTED";
    constructor();
}
export declare class InviteNotResendableError extends DomainError {
    readonly statusCode = 409;
    readonly code = "INVITE_NOT_RESENDABLE";
    constructor(status: string);
    private static messageFor;
}
export declare class InviteRevokedError extends DomainError {
    readonly statusCode = 410;
    readonly code = "INVITE_REVOKED";
    constructor();
}
export declare class DuplicatePendingInviteError extends DomainError {
    readonly statusCode = 409;
    readonly code = "DUPLICATE_PENDING_INVITE";
    constructor(email: string);
}
export declare class InviteNotPendingError extends DomainError {
    readonly statusCode = 409;
    readonly code = "INVITE_NOT_PENDING";
    constructor(status: string);
}
export declare class UnauthorizedInviteRevokeError extends DomainError {
    readonly statusCode = 403;
    readonly code = "UNAUTHORIZED_INVITE_REVOKE";
    constructor();
}
//# sourceMappingURL=membershipInvite.errors.d.ts.map