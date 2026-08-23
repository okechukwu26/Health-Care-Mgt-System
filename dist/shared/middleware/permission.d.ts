import { NextFunction, Request, Response } from "express";
import { PermissionCode } from "../../modules/role/permission.enum";
export declare const validatePermission: (permission: PermissionCode) => (req: Request, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=permission.d.ts.map