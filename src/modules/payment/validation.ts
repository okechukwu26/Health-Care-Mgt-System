import z from "zod";

export const initializeTransactionSchema = z.object({
  planId: z.string({ error: "is required" }).min(1),
  planPriceId: z.string({ error: "is required" }).min(1),
  provider: z.enum(["STRIPE", "PAYSTACK", "FLUTTERWAVE"], {
    error: "is required or invalid",
  }),
  email: z.string({ error: "is required" }).email("is invalid"),
  callbackUrl: z.string().url("is invalid URL").optional(),
  convertNow: z.boolean().optional().default(false),
});
