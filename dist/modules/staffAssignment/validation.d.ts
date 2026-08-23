import { z } from "zod";
export declare const assignStaffSchema: z.ZodObject<{
    staffProfileId: z.ZodString;
    locationId: z.ZodString;
    departmentId: z.ZodOptional<z.ZodString>;
    isPrimary: z.ZodOptional<z.ZodBoolean>;
    startDate: z.ZodOptional<z.ZodCoercedDate<unknown>>;
}, z.core.$strip>;
export declare const endStaffAssignmentSchema: z.ZodObject<{
    endDate: z.ZodOptional<z.ZodCoercedDate<unknown>>;
}, z.core.$strip>;
export declare const getAssignmentsQuerySchema: z.ZodObject<{
    page: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    limit: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    locationId: z.ZodOptional<z.ZodString>;
    departmentId: z.ZodOptional<z.ZodString>;
    isActive: z.ZodOptional<z.ZodEnum<{
        false: "false";
        true: "true";
    }>>;
    isPrimary: z.ZodOptional<z.ZodEnum<{
        false: "false";
        true: "true";
    }>>;
}, z.core.$strip>;
//# sourceMappingURL=validation.d.ts.map