import { DomainError } from '../../../shared/kernel/domainError';
export declare class InvalidTenantDataError extends DomainError {
    readonly statusCode = 400;
    readonly code = "INVALID_TENANT_DATA";
}
export declare class DuplicateTenantSlugError extends DomainError {
    readonly statusCode = 409;
    readonly code = "DUPLICATE_TENANT_SLUG";
    constructor(slug: string);
}
export declare class TenantNotFoundError extends DomainError {
    readonly statusCode = 404;
    readonly code = "TENANT_NOT_FOUND";
    constructor(identifier: string);
}
//# sourceMappingURL=tenant.errors.d.ts.map