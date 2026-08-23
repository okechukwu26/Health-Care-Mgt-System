import { z } from "zod";
export declare const createDepartmentSchema: z.ZodObject<{
    name: z.ZodString;
    code: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    isActive: z.ZodBoolean;
    locationId: z.ZodUUID;
}, z.core.$strip>;
export type CreateDepartmentInput = z.infer<typeof createDepartmentSchema>;
//# sourceMappingURL=validation.d.ts.map