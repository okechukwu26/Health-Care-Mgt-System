import { z } from "zod";
export declare const startEncounterSchema: z.ZodObject<{
    patientId: z.ZodString;
    appointmentId: z.ZodOptional<z.ZodString>;
    locationId: z.ZodString;
    departmentId: z.ZodOptional<z.ZodString>;
    clinicianId: z.ZodOptional<z.ZodString>;
    type: z.ZodOptional<z.ZodEnum<{
        EMERGENCY: "EMERGENCY";
        FOLLOW_UP: "FOLLOW_UP";
        INPATIENT: "INPATIENT";
        OUTPATIENT: "OUTPATIENT";
        TELEMEDICINE: "TELEMEDICINE";
    }>>;
    chiefComplaint: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const updateEncounterNotesSchema: z.ZodObject<{
    chiefComplaint: z.ZodOptional<z.ZodString>;
    history: z.ZodOptional<z.ZodString>;
    examinationNotes: z.ZodOptional<z.ZodString>;
    assessment: z.ZodOptional<z.ZodString>;
    plan: z.ZodOptional<z.ZodString>;
    followUpDate: z.ZodOptional<z.ZodCoercedDate<unknown>>;
}, z.core.$strip>;
export declare const getEncountersQuerySchema: z.ZodObject<{
    page: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    limit: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    locationId: z.ZodOptional<z.ZodString>;
    departmentId: z.ZodOptional<z.ZodString>;
    clinicianId: z.ZodOptional<z.ZodString>;
    status: z.ZodOptional<z.ZodEnum<{
        CLOSED: "CLOSED";
        OPEN: "OPEN";
    }>>;
    type: z.ZodOptional<z.ZodEnum<{
        EMERGENCY: "EMERGENCY";
        FOLLOW_UP: "FOLLOW_UP";
        INPATIENT: "INPATIENT";
        OUTPATIENT: "OUTPATIENT";
        TELEMEDICINE: "TELEMEDICINE";
    }>>;
}, z.core.$strip>;
//# sourceMappingURL=validation.d.ts.map