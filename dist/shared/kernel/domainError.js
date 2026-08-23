/**
 * Base class for all domain-layer errors, across all modules.
 * Domain code throws these — never Prisma errors, never HTTP status codes —
 * so business logic stays testable without Express or a database in the loop.
 */
export class DomainError extends Error {
    constructor(message) {
        super(message);
        this.name = this.constructor.name;
    }
}
//# sourceMappingURL=domainError.js.map