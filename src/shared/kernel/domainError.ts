/**
 * Base class for all domain-layer errors, across all modules.
 * Domain code throws these — never Prisma errors, never HTTP status codes —
 * so business logic stays testable without Express or a database in the loop.
 */
export abstract class DomainError extends Error {
  abstract readonly statusCode: number;
  abstract readonly code: string;

  constructor(message: string) {
    super(message);
    this.name = this.constructor.name;
  }
}
