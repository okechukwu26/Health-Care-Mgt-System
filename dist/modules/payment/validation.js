import z from "zod";
export const initializeTransactionSchema = z.object({
    planId: z.string({ error: "is required" }).min(1),
    planPriceId: z.string({ error: "is required" }).min(1),
    provider: z.enum(["STRIPE", "PAYSTACK", "FLUTTERWAVE"], {
        error: "is required or invalid",
    }),
    email: z.string({ error: "is required" }).email("is invalid"),
    convertNow: z.boolean().optional().default(false),
});
//# sourceMappingURL=validation.js.map