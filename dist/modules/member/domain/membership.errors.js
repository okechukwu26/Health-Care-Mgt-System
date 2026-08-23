import { DomainError } from "../../../shared/kernel/domainError";
export class DuplicateMembershipError extends DomainError {
    statusCode = 409;
    code = "DUPLICATE_MEMBERSHIP";
    constructor() {
        super("This user already has a membership at this tenant");
    }
}
export class MembershipNotFoundError extends DomainError {
    statusCode = 403;
    code = "MEMBERSHIP_NOT_FOUND";
    constructor() {
        // Deliberately vague, same reasoning as InvalidCredentialsError —
        // don't tell an unauthorized caller whether the email exists at all,
        // just that this combination doesn't grant access.
        super("No access found for this account at this tenant");
    }
}
export class MembershipSuspendedError extends DomainError {
    statusCode = 403;
    code = "MEMBERSHIP_SUSPENDED";
    constructor() {
        super("Access to this tenant has been suspended");
    }
}
//# sourceMappingURL=membership.errors.js.map