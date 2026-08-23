import { z } from "zod";
export declare const addEmergencyContactSchema: z.ZodObject<{
    fullName: z.ZodString;
    relationship: z.ZodOptional<z.ZodString>;
    phone: z.ZodOptional<z.ZodString>;
    email: z.ZodOptional<z.ZodString>;
    address: z.ZodOptional<z.ZodString>;
    isPrimary: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export declare const updateEmergencyContactSchema: z.ZodObject<{
    fullName: z.ZodOptional<z.ZodString>;
    relationship: z.ZodOptional<z.ZodString>;
    phone: z.ZodOptional<z.ZodString>;
    email: z.ZodOptional<z.ZodString>;
    address: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
//# sourceMappingURL=emergencyContact.validation.d.ts.map