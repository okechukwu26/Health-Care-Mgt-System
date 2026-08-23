import { z } from "zod";
export declare const bookAppointmentSchema: z.ZodObject<{
    patientId: z.ZodString;
    locationId: z.ZodString;
    departmentId: z.ZodOptional<z.ZodString>;
    clinicianId: z.ZodOptional<z.ZodString>;
    reason: z.ZodOptional<z.ZodString>;
    scheduledAt: z.ZodCoercedDate<unknown>;
    durationMinutes: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    notes: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const rescheduleAppointmentSchema: z.ZodObject<{
    scheduledAt: z.ZodCoercedDate<unknown>;
    durationMinutes: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
}, z.core.$strip>;
export declare const updateAppointmentDetailsSchema: z.ZodObject<{
    reason: z.ZodOptional<z.ZodString>;
    notes: z.ZodOptional<z.ZodString>;
    clinicianId: z.ZodOptional<z.ZodString>;
    departmentId: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const cancelAppointmentSchema: z.ZodObject<{
    reason: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const getAppointmentsQuerySchema: z.ZodObject<{
    page: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    limit: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    locationId: z.ZodOptional<z.ZodString>;
    departmentId: z.ZodOptional<z.ZodString>;
    clinicianId: z.ZodOptional<z.ZodString>;
    status: z.ZodOptional<z.ZodEnum<{
        CANCELLED: "CANCELLED";
        CHECKED_IN: "CHECKED_IN";
        COMPLETED: "COMPLETED";
        CONFIRMED: "CONFIRMED";
        IN_PROGRESS: "IN_PROGRESS";
        NO_SHOW: "NO_SHOW";
        PENDING: "PENDING";
    }>>;
    fromDate: z.ZodOptional<z.ZodCoercedDate<unknown>>;
    toDate: z.ZodOptional<z.ZodCoercedDate<unknown>>;
}, z.core.$strip>;
export declare const walkInSchema: z.ZodObject<{
    patientId: z.ZodString;
    locationId: z.ZodString;
    departmentId: z.ZodOptional<z.ZodString>;
    clinicianId: z.ZodOptional<z.ZodString>;
    reason: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const getQueueQuerySchema: z.ZodObject<{
    locationId: z.ZodString;
    departmentId: z.ZodOptional<z.ZodString>;
    date: z.ZodOptional<z.ZodCoercedDate<unknown>>;
}, z.core.$strip>;
//# sourceMappingURL=appointment.validation.d.ts.map