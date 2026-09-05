export class RoleNotFoundError extends Error {
  constructor() {
    super("role not found");
    this.name = "RoleNotFoundError";
  }
}

export class RoleNotEditableError extends Error {
  constructor() {
    super("system roles cannot be modified");
    this.name = "RoleNotEditableError";
  }
}

export class NoPermissionsProvidedError extends Error {
  constructor() {
    super("at least one permissionId must be provided");
    this.name = "NoPermissionsProvidedError";
  }
}
export class ConflictException extends Error {
  constructor(assignedUsers: number) {
    super(
      `Role has ${assignedUsers} assigned user(s). Reassign or remove them first.`,
    );
    this.name = "ConflictException";
  }
}

export class PermissionAlreadyAssignedError extends Error {
  constructor() {
    super("permission is already assigned to this role");
    this.name = "PermissionAlreadyAssignedError";
  }
}

export class PermissionNotAssignedError extends Error {
  constructor() {
    super("permission is not assigned to this role");
    this.name = "PermissionNotAssignedError";
  }
}
