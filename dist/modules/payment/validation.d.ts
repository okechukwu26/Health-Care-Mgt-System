import z from "zod";
export declare const initializeTransactionSchema: z.ZodObject<{
    planId: z.ZodString;
    planPriceId: z.ZodString;
    provider: z.ZodEnum<{
        FLUTTERWAVE: "FLUTTERWAVE";
        PAYSTACK: "PAYSTACK";
        STRIPE: "STRIPE";
    }>;
    email: z.ZodString;
    convertNow: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
}, z.core.$strip>;
//# sourceMappingURL=validation.d.ts.map