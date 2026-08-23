import { z } from "zod";
export declare const createStaffProfileSchema: z.ZodObject<{
    membershipId: z.ZodString;
    locationId: z.ZodOptional<z.ZodString>;
    departmentId: z.ZodOptional<z.ZodString>;
    jobTitle: z.ZodOptional<z.ZodString>;
    specialty: z.ZodOptional<z.ZodString>;
    licenseNumber: z.ZodOptional<z.ZodString>;
    employmentType: z.ZodOptional<z.ZodString>;
    hireDate: z.ZodOptional<z.ZodCoercedDate<unknown>>;
}, z.core.$strip>;
export declare const updateStaffProfileSchema: z.ZodObject<{
    jobTitle: z.ZodOptional<z.ZodString>;
    specialty: z.ZodOptional<z.ZodString>;
    licenseNumber: z.ZodOptional<z.ZodString>;
    employmentType: z.ZodOptional<z.ZodString>;
    locationId: z.ZodOptional<z.ZodString>;
    departmentId: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const terminateStaffProfileSchema: z.ZodObject<{
    terminationDate: z.ZodOptional<z.ZodCoercedDate<unknown>>;
}, z.core.$strip>;
export declare const getStaffQuerySchema: z.ZodObject<{
    page: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    limit: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    isActive: z.ZodOptional<z.ZodEnum<{
        false: "false";
        true: "true";
    }>>;
    locationId: z.ZodOptional<z.ZodString>;
    departmentId: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
//# sourceMappingURL=validation.d.ts.map