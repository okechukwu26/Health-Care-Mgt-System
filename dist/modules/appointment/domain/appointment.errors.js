export class AppointmentNotFoundError extends Error {
    constructor() {
        super("appointment not found");
        this.name = "AppointmentNotFoundError";
    }
}
export class ClinicianDoubleBookedError extends Error {
    constructor() {
        super("clinician already has an appointment overlapping this time");
        this.name = "ClinicianDoubleBookedError";
    }
}
export class InvalidAppointmentStatusTransitionError extends Error {
    constructor(from, to) {
        super(`cannot transition appointment from ${from} to ${to}`);
        this.name = "InvalidAppointmentStatusTransitionError";
    }
}
export class AppointmentAlreadyHasEncounterError extends Error {
    constructor() {
        super("appointment already has an encounter");
        this.name = "AppointmentAlreadyHasEncounterError";
    }
}
//# sourceMappingURL=appointment.errors.js.map