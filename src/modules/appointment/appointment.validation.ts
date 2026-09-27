import { z } from "zod";

export const bookAppointmentSchema = z.object({
  patientId: z.string({ error: "is required" }).min(1, "cannot be empty"),

  locationId: z.string({ error: "is required" }).min(1, "cannot be empty"),

  departmentId: z.string().optional(),

  clinicianId: z
    .string({ error: "Attending Doctor/Specialist is required" })
    .min(1, "Attending Doctor/Specialist cannot be empty"),

  reason: z.string().trim().optional(),

  scheduledAt: z.coerce.date({ error: "is required or invalid" }),

  durationMinutes: z.coerce.number().int().min(5).max(480).optional(),

  notes: z.string().trim().optional(),
});

export const rescheduleAppointmentSchema = z.object({
  scheduledAt: z.coerce.date({ error: "is required or invalid" }),

  durationMinutes: z.coerce.number().int().min(5).max(480).optional(),
});

export const updateAppointmentDetailsSchema = z.object({
  reason: z.string().trim().optional(),

  notes: z.string().trim().optional(),

  clinicianId: z.string().optional(),

  departmentId: z.string().optional(),
});

export const cancelAppointmentSchema = z.object({
  reason: z.string().trim().optional(),
});

export const appointmentChangeRequestSchema = z.object({
  proposedAt: z.coerce.date({ error: "is required or invalid" }),
  durationMinutes: z.coerce.number().int().min(5).max(480).optional(),
  message: z.string().trim().max(2000).optional(),
});

export const respondToAppointmentChangeRequestSchema = z.object({
  accept: z.boolean({ error: "is required" }),
  message: z.string().trim().max(2000).optional(),
});

export const getAppointmentsQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),

  limit: z.coerce.number().int().min(1).max(100).default(20),

  search: z.string().trim().optional(),

  locationId: z.string().optional(),

  departmentId: z.string().optional(),

  clinicianId: z.string().optional(),

  status: z
    .preprocess(
      (val) => (val === "" || val === "ALL" ? undefined : val),
      z
        .enum([
          "PENDING",
          "CONFIRMED",
          "CHECKED_IN",
          "IN_PROGRESS",
          "COMPLETED",
          "CANCELLED",
          "NO_SHOW",
        ])
        .optional()
    ),

  fromDate: z.coerce.date().optional(),

  toDate: z.coerce.date().optional(),
});

export const walkInSchema = z.object({
  patientId: z.string({ error: "is required" }).min(1, "cannot be empty"),
  locationId: z.string({ error: "is required" }).min(1, "cannot be empty"),
  departmentId: z.string().optional(),
  clinicianId: z.string().optional(),
  reason: z.string().trim().optional(),
});

export const getQueueQuerySchema = z.object({
  locationId: z.string().optional(),
  departmentId: z.string().optional(),
  date: z.coerce.date().optional(),
});
