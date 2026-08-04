import { DomainError } from '../../../shared/kernel/domainError';

export class InvalidTenantDataError extends DomainError {
  readonly statusCode = 400;
  readonly code = 'INVALID_TENANT_DATA';
}

export class DuplicateTenantSlugError extends DomainError {
  readonly statusCode = 409;
  readonly code = 'DUPLICATE_TENANT_SLUG';
  constructor(slug: string) {
    super(`A tenant with slug "${slug}" already exists`);
  }
}

export class TenantNotFoundError extends DomainError {
  readonly statusCode = 404;
  readonly code = 'TENANT_NOT_FOUND';
  constructor(identifier: string) {
    super(`Tenant "${identifier}" not found`);
  }
}
