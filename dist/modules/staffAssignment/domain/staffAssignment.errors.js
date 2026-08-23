export class StaffAssignmentNotFoundError extends Error {
    constructor() {
        super("staff assignment not found");
        this.name = "StaffAssignmentNotFoundError";
    }
}
export class InvalidAssignmentDateRangeError extends Error {
    constructor() {
        super("endDate cannot be before startDate");
        this.name = "InvalidAssignmentDateRangeError";
    }
}
export class AssignmentAlreadyEndedError extends Error {
    constructor() {
        super("this assignment has already ended");
        this.name = "AssignmentAlreadyEndedError";
    }
}
//# sourceMappingURL=staffAssignment.errors.js.map