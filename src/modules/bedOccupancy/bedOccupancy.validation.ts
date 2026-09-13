import { z } from "zod";

export const checkInSchema = z.object({
  bedId: z.string({ error: "is required" }).min(1, "cannot be empty"),
  patientId: z.string({ error: "is required" }).min(1, "cannot be empty"),
  admissionId: z.string().optional(),
  encounterId: z.string().optional(),
  checkInAt: z.coerce.date().optional(),
  expectedCheckOutAt: z.coerce.date().optional(),
  notes: z.string().trim().optional(),
});

export const checkOutSchema = z.object({
  dischargeNote: z.string().trim().optional(),
  checkOutAt: z.coerce.date().optional(),
  nextBedStatus: z.enum(["AVAILABLE", "MAINTENANCE", "RESERVED"]).optional(),
});

export const transferBedSchema = z.object({
  targetBedId: z
    .string({ error: "is required" })
    .min(1, "targetBedId cannot be empty"),
  reason: z.string().trim().optional(),
  transferredAt: z.coerce.date().optional(),
  sourceBedNextStatus: z
    .enum(["AVAILABLE", "MAINTENANCE", "RESERVED"])
    .optional(),
});

export const getOccupanciesQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  status: z
    .enum(["OCCUPIED", "CHECKED_OUT", "TRANSFERRED", "CANCELLED"])
    .optional(),
  bedId: z.string().optional(),
  patientId: z.string().optional(),
  wardId: z.string().optional(),
  roomId: z.string().optional(),
  locationId: z.string().optional(),
  search: z.string().trim().optional(),
  startDate: z.coerce.date().optional(),
  endDate: z.coerce.date().optional(),
});

export const getAvailableBedsQuerySchema = z.object({
  wardId: z.string().optional(),
  roomId: z.string().optional(),
  locationId: z.string().optional(),
  bedType: z.string().trim().optional(),
  search: z.string().trim().optional(),
});

export const getBedStatsQuerySchema = z.object({
  locationId: z.string().optional(),
  wardId: z.string().optional(),
});

export const paginationQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
});
