import { z } from "zod";

export const createPatientTransferSchema = z.object({
  // Transfers always originate from a patient registered by the sending
  // facility. Snapshot fields are derived server-side so they cannot be
  // forged by a client.
  patientId: z.string().uuid("Invalid patient ID"),
  destinationFacility: z.string().min(1, "Destination facility name is required"),
  destinationTenantId: z.string().uuid().optional(),
  tenantConnectionId: z.string().uuid().optional(),
  transferReason: z.string().min(1, "Transfer reason is required"),
  clinicalSummary: z.string().optional(),
  transportMode: z.enum(["ALS_AMBULANCE", "BLS_AMBULANCE", "CRITICAL_AIR", "PRIVATE_VEHICLE", "OTHER"]).default("ALS_AMBULANCE"),
  urgency: z.enum(["LOW", "MEDIUM", "HIGH", "EMERGENCY"]).default("HIGH"),
  receivingDoctor: z.string().optional(),
  accompanyingNurse: z.string().optional(),
  notes: z.string().optional(),
});

export const updatePatientTransferSchema = z.object({
  destinationFacility: z.string().min(1).optional(),
  transferReason: z.string().min(1).optional(),
  clinicalSummary: z.string().optional(),
  transportMode: z.enum(["ALS_AMBULANCE", "BLS_AMBULANCE", "CRITICAL_AIR", "PRIVATE_VEHICLE", "OTHER"]).optional(),
  urgency: z.enum(["LOW", "MEDIUM", "HIGH", "EMERGENCY"]).optional(),
  receivingDoctor: z.string().optional(),
  accompanyingNurse: z.string().optional(),
  notes: z.string().optional(),
});

export const updatePatientTransferStatusSchema = z.object({
  status: z.enum(["PENDING", "APPROVED", "IN_TRANSIT", "COMPLETED", "REJECTED", "CANCELLED"]),
  destinationLocationId: z.string().uuid("Invalid destination location ID").optional(),
  notes: z.string().optional(),
});
