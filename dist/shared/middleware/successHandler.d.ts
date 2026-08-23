import { Response } from "express";
interface SuccessBody {
    data?: any;
    statusCode: number;
    message: string;
}
export declare function successHandler(res: Response, payload: SuccessBody): Response<any, Record<string, any>>;
export {};
//# sourceMappingURL=successHandler.d.ts.map