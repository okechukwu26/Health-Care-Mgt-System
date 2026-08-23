import { Request, Response, NextFunction } from "express";
import { BaseError } from "../../errors";
export declare function errorHandler(err: BaseError, req: Request, res: Response, next: NextFunction): Promise<Response<any, Record<string, any>>>;
//# sourceMappingURL=errorHandler.d.ts.map