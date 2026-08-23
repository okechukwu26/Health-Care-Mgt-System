export declare class AppointmentNotFoundError extends Error {
    constructor();
}
export declare class ClinicianDoubleBookedError extends Error {
    constructor();
}
export declare class InvalidAppointmentStatusTransitionError extends Error {
    constructor(from: string, to: string);
}
export declare class AppointmentAlreadyHasEncounterError extends Error {
    constructor();
}
//# sourceMappingURL=appointment.errors.d.ts.map