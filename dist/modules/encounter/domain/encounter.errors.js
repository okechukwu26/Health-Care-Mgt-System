export class EncounterNotFoundError extends Error {
    constructor() {
        super("encounter not found");
        this.name = "EncounterNotFoundError";
    }
}
export class EncounterAlreadyClosedError extends Error {
    constructor() {
        super("encounter is already closed");
        this.name = "EncounterAlreadyClosedError";
    }
}
export class EncounterAlreadyExistsForAppointmentError extends Error {
    constructor() {
        super("an encounter already exists for this appointment");
        this.name = "EncounterAlreadyExistsForAppointmentError";
    }
}
//# sourceMappingURL=encounter.errors.js.map