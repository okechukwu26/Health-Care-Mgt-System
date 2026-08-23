import { DomainError } from "../../../shared/kernel/domainError";
export class InviteNotFoundError extends DomainError {
    statusCode = 404;
    code = "INVITE_NOT_FOUND";
    constructor() {
        super("Invite not found or has already been used");
    }
}
export class InviteExpiredError extends DomainError {
    statusCode = 410;
    code = "INVITE_EXPIRED";
    constructor() {
        super("This invite link has expired — ask the sender to send a new one");
    }
}
export class InviteAlreadyAcceptedError extends DomainError {
    statusCode = 409;
    code = "INVITE_ALREADY_ACCEPTED";
    constructor() {
        super("This invite has already been accepted");
    }
}
export class InviteNotResendableError extends DomainError {
    statusCode = 409;
    code = "INVITE_NOT_RESENDABLE";
    constructor(status) {
        super(InviteNotResendableError.messageFor(status));
    }
    static messageFor(status) {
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
    statusCode = 410;
    code = "INVITE_REVOKED";
    constructor() {
        super("This invite has been revoked");
    }
}
export class DuplicatePendingInviteError extends DomainError {
    statusCode = 409;
    code = "DUPLICATE_PENDING_INVITE";
    constructor(email) {
        super(`A pending invite for "${email}" already exists at this tenant`);
    }
}
export class InviteNotPendingError extends DomainError {
    statusCode = 409;
    code = "INVITE_NOT_PENDING";
    constructor(status) {
        super(`Cannot perform this action — invite is already ${status.toLowerCase()}`);
    }
}
export class UnauthorizedInviteRevokeError extends DomainError {
    statusCode = 403;
    code = "UNAUTHORIZED_INVITE_REVOKE";
    constructor() {
        super("Only the sender or a tenant admin can revoke an invite");
    }
}
//# sourceMappingURL=membershipInvite.errors.js.map