import { DomainError } from "../../../shared/kernel/domainError";
export declare class DuplicateMembershipError extends DomainError {
    readonly statusCode = 409;
    readonly code = "DUPLICATE_MEMBERSHIP";
    constructor();
}
export declare class MembershipNotFoundError extends DomainError {
    readonly statusCode = 403;
    readonly code = "MEMBERSHIP_NOT_FOUND";
    constructor();
}
export declare class MembershipSuspendedError extends DomainError {
    readonly statusCode = 403;
    readonly code = "MEMBERSHIP_SUSPENDED";
    constructor();
}
//# sourceMappingURL=membership.errors.d.ts.map