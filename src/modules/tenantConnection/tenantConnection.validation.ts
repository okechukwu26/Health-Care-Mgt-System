import { z } from "zod";

export const requestTenantConnectionSchema = z.object({
  receiverTenantId: z.string().uuid("Invalid recipient facility ID").optional(),
  receiverTenantSlug: z.string().min(1, "Recipient facility slug or code is required").optional(),
  notes: z.string().trim().optional(),
}).refine((data) => !!data.receiverTenantId || !!data.receiverTenantSlug, {
  message: "Either receiverTenantId or receiverTenantSlug must be provided",
});

export const respondTenantConnectionSchema = z.object({
  action: z.enum(["accept", "reject", "disconnect"]),
  notes: z.string().trim().optional(),
});
