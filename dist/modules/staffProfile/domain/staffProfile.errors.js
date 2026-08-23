export class StaffProfileNotFoundError extends Error {
    constructor() {
        super("staff profile not found");
        this.name = "StaffProfileNotFoundError";
    }
}
export class DuplicateEmployeeNoError extends Error {
    constructor() {
        super("employee number already exists for this tenant");
        this.name = "DuplicateEmployeeNoError";
    }
}
export class StaffProfileAlreadyExistsError extends Error {
    constructor() {
        super("a staff profile already exists for this membership");
        this.name = "StaffProfileAlreadyExistsError";
    }
}
export class StaffProfileInactiveError extends Error {
    constructor() {
        super("staff profile is inactive");
        this.name = "StaffProfileInactiveError";
    }
}
//# sourceMappingURL=staffProfile.errors.js.map