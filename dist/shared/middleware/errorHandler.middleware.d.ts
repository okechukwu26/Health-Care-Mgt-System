import { Request, Response, NextFunction } from "express";
/**
 * Domain-layer errors (thrown by entities/use-cases) get mapped to the right
 * status code here — so entities can throw plain, ORM-free errors like
 * `throw new DuplicateMedicalRecordNoError(...)` without knowing about HTTP.
 */
export declare function errorHandler(err: unknown, req: Request, res: Response, next: NextFunction): void;
//# sourceMappingURL=errorHandler.middleware.d.ts.map