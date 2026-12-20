import { z } from "zod";

export const analyticsRangeQuerySchema = z.object({
  range: z.enum(["7d", "30d", "90d"]).default("30d"),
});
