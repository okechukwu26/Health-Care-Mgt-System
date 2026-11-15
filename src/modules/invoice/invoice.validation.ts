import { z } from "zod";

export const createInvoiceItemSchema = z.object({
  description: z
    .string({ error: "description is required" })
    .min(1, "description cannot be empty"),
  quantity: z.coerce.number().positive("quantity must be positive").default(1),
  unitPrice: z.coerce.number().min(0, "unitPrice cannot be negative"),
  itemType: z.string().trim().optional(),
});

export const createInvoiceSchema = z.object({
  patientId: z.string().optional(),
  locationId: z.string().optional(),
  subscriptionId: z.string().optional(),
  currency: z.enum(["USD", "NGN", "EUR", "GBP"]).optional(),
  taxTotal: z.coerce.number().min(0).optional(),
  discountTotal: z.coerce.number().min(0).optional(),
  issuedAt: z.coerce.date().optional(),
  dueAt: z.coerce.date().optional(),
  notes: z.string().trim().optional(),
  items: z
    .array(createInvoiceItemSchema)
    .min(1, "Invoice must contain at least one line item"),
});

export const voidInvoiceSchema = z.object({
  reason: z.string().trim().optional(),
});

export const recordPaymentOnInvoiceSchema = z.object({
  amount: z.coerce.number().positive("Payment amount must be positive"),
  paymentMethod: z.string().trim().optional(),
});

export const listInvoicesQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  status: z
    .enum(["DRAFT", "PENDING", "PARTIALLY_PAID", "PAID", "VOID", "OVERDUE"])
    .optional(),
  patientId: z.string().optional(),
  locationId: z.string().optional(),
  search: z.string().trim().optional(),
  startDate: z.coerce.date().optional(),
  endDate: z.coerce.date().optional(),
  minAmount: z.coerce.number().optional(),
  maxAmount: z.coerce.number().optional(),
});
