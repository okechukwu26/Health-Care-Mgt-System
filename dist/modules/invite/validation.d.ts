import { z } from "zod";
export declare const sendInviteSchema: z.ZodObject<{
    email: z.ZodString;
    roleId: z.ZodString;
    locationId: z.ZodOptional<z.ZodString>;
    departmentId: z.ZodOptional<z.ZodString>;
    firstName: z.ZodString;
    lastName: z.ZodString;
    type: z.ZodEnum<{
        readonly OWNER: 'OWNER';
        readonly STANDARD: 'STANDARD';
    }>;
}, z.core.$strip>;
export declare const resendInviteSchema: z.ZodObject<{
    inviteId: z.ZodString;
}, z.core.$strip>;
export declare const acceptInviteSchema: z.ZodObject<{
    rawToken: z.ZodString;
    password: z.ZodString;
}, z.core.$strip>;
//# sourceMappingURL=validation.d.ts.map