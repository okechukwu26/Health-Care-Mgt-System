import { DomainError } from '../../../shared/kernel/domainError';
export class InvalidTenantDataError extends DomainError {
    statusCode = 400;
    code = 'INVALID_TENANT_DATA';
}
export class DuplicateTenantSlugError extends DomainError {
    statusCode = 409;
    code = 'DUPLICATE_TENANT_SLUG';
    constructor(slug) {
        super(`A tenant with slug "${slug}" already exists`);
    }
}
export class TenantNotFoundError extends DomainError {
    statusCode = 404;
    code = 'TENANT_NOT_FOUND';
    constructor(identifier) {
        super(`Tenant "${identifier}" not found`);
    }
}
//# sourceMappingURL=tenant.errors.js.map