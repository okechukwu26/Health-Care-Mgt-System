import { z } from "zod";
export declare const signupTenantSchema: z.ZodObject<{
    tenantName: z.ZodString;
    slug: z.ZodString;
    ownerFirstName: z.ZodString;
    ownerLastName: z.ZodString;
    ownerEmail: z.ZodString;
    ownerPassword: z.ZodString;
}, z.core.$strip>;
export type SignupTenantInputSchema = z.infer<typeof signupTenantSchema>;
//# sourceMappingURL=validation.d.ts.map