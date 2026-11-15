import { z } from "zod";

export const admitPatientSchema = z
  .object({
    patientId: z.string({ error: "is required" }).min(1, "patientId cannot be empty"),
    encounterId: z.string().optional(),
    bedId: z.string({ error: "is required" }).min(1, "bedId cannot be empty"),
    admissionReason: z.string().trim().optional(),
    admittingDiagnosis: z.string().trim().optional(),
    estimatedStayDays: z.coerce.number().optional(),
    admittedAt: z.coerce.date().optional(),
    expectedDischargeAt: z.coerce.date().optional(),
  })
  .passthrough();

export const dischargePatientSchema = z.object({
  dischargeSummary: z.string().trim().optional(),
  dischargedAt: z.coerce.date().optional(),
});

export const transferAdmissionSchema = z.object({
  targetBedId: z
    .string({ error: "is required" })
    .min(1, "targetBedId cannot be empty"),
  transferReason: z.string().trim().optional(),
});

export const listAdmissionsQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  status: z.enum(["ADMITTED", "DISCHARGED", "TRANSFERRED"]).optional(),
  patientId: z.string().optional(),
  bedId: z.string().optional(),
  wardId: z.string().optional(),
  locationId: z.string().optional(),
  clinicianId: z.string().optional(),
  search: z.string().trim().optional(),
  admittedFrom: z.coerce.date().optional(),
  admittedTo: z.coerce.date().optional(),
});
