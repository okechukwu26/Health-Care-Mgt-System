import { z } from "zod";
export declare const createRoleSchema: z.ZodObject<{
    name: z.ZodString;
    code: z.ZodString;
    description: z.ZodString;
}, z.core.$strip>;
export declare const updateRoleSchema: z.ZodObject<{
    name: z.ZodString;
    description: z.ZodString;
}, z.core.$strip>;
export declare const permissionIdsSchema: z.ZodObject<{
    permissionIds: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
//# sourceMappingURL=validation.d.ts.map