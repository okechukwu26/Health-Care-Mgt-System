import { z } from "zod";
import {
  InventoryItemType,
  StockMovementType,
} from "../../generated/prisma/enums";

export const createInventoryItemSchema = z.object({
  name: z.string().min(1),
  type: z.nativeEnum(InventoryItemType),
  locationId: z.string().optional(),
  description: z.string().optional(),
  unitOfMeasure: z.string().optional(),
  reorderLevel: z.coerce.number().nonnegative().optional(),
  currentStock: z.coerce.number().nonnegative().optional(),
  unitCost: z.coerce.number().nonnegative().optional(),
  isActive: z.coerce.boolean().optional(),
  medicationId: z.string().optional(),
});

export const updateInventoryItemSchema = z.object({
  name: z.string().min(1).optional(),
  description: z.string().optional(),
  unitOfMeasure: z.string().optional(),
  reorderLevel: z.coerce.number().nonnegative().optional(),
  unitCost: z.coerce.number().nonnegative().optional(),
  isActive: z.coerce.boolean().optional(),
  locationId: z.string().optional(),
});

export const adjustStockSchema = z
  .object({
    type: z.nativeEnum(StockMovementType),
    quantity: z.coerce.number(),
    locationId: z.string().optional(),
    referenceNo: z.string().optional(),
    notes: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.type === StockMovementType.IN && (!data.referenceNo || !data.referenceNo.trim())) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["referenceNo"],
        message: "Stock intake must reference a Purchase Order or delivery receipt",
      });
    }
    if (data.type !== StockMovementType.ADJUSTMENT && data.quantity <= 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["quantity"],
        message: "Quantity must be greater than zero for this movement type",
      });
    }
    if (data.type === StockMovementType.ADJUSTMENT && data.quantity === 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["quantity"],
        message: "Adjustment quantity cannot be zero",
      });
    }
  });
