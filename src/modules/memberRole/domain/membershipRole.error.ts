// modules/membership/domain/membershipRole.error.ts
import { DomainError } from "../../../shared/kernel/domainError";

export class RoleNotFoundError extends DomainError {
  readonly statusCode = 404;
  readonly code = "ROLE_NOT_FOUND";
  constructor() {
    super("role not found");
    this.name = "RoleNotFoundError";
  }
}

export class RoleAlreadyAssignedError extends DomainError {
  readonly statusCode = 409;
  readonly code = "ROLE_ALREADY_ASSIGNED";
  constructor() {
    super("role already assigned");
    this.name = "RoleAlreadyAssignedError";
  }
}

export class RoleNotAssignedError extends DomainError {
  readonly statusCode = 409;
  readonly code = "ROLE_NOT_ASSIGNED";
  constructor() {
    super("role not aassigned");
    this.name = "RoleNotAssigned";
  }
}

export class CannotRemoveLastRoleError extends DomainError {
  readonly statusCode = 409;
  readonly code = "CANNOT_REMOVE_LAST_ROLE";
  constructor() {
    super("can not remove last role");
    this.name = "CannotRemoveLastRole";
  }
}

export class SystemRoleImmutableError extends DomainError {
  readonly statusCode = 403;
  readonly code = "SYSTEM_ROLE_IMMUTABLE";
  constructor() {
    super("can not mutate a system role");
    this.name = "SystemRoleImmutable";
  }
}
