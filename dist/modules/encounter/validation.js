import { z } from "zod";
export const startEncounterSchema = z.object({
    patientId: z.string({ error: "is required" }).min(1),
    appointmentId: z.string().optional(),
    locationId: z.string({ error: "is required" }).min(1),
    departmentId: z.string().optional(),
    clinicianId: z.string().optional(),
    type: z
        .enum(["OUTPATIENT", "INPATIENT", "EMERGENCY", "FOLLOW_UP", "TELEMEDICINE"])
        .optional(),
    chiefComplaint: z.string().trim().optional(),
});
export const updateEncounterNotesSchema = z.object({
    chiefComplaint: z.string().trim().optional(),
    history: z.string().trim().optional(),
    examinationNotes: z.string().trim().optional(),
    assessment: z.string().trim().optional(),
    plan: z.string().trim().optional(),
    followUpDate: z.coerce.date().optional(),
});
export const getEncountersQuerySchema = z.object({
    page: z.coerce.number().int().optional(),
    limit: z.coerce.number().int().optional(),
    locationId: z.string().optional(),
    departmentId: z.string().optional(),
    clinicianId: z.string().optional(),
    status: z.enum(["OPEN", "CLOSED"]).optional(),
    type: z
        .enum(["OUTPATIENT", "INPATIENT", "EMERGENCY", "FOLLOW_UP", "TELEMEDICINE"])
        .optional(),
});
//# sourceMappingURL=validation.js.map