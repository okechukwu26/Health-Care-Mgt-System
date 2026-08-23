import { v7 as uuidv7 } from "uuid";
import { InvalidAppointmentStatusTransitionError } from "./appointment.errors";
// Only these forward transitions are allowed. Anything not listed here
// (e.g. COMPLETED -> CHECKED_IN) is rejected by assertTransition().
const ALLOWED_TRANSITIONS = {
    PENDING: ["CONFIRMED", "CANCELLED"],
    CONFIRMED: ["CHECKED_IN", "CANCELLED", "NO_SHOW"],
    CHECKED_IN: ["IN_PROGRESS", "CANCELLED"],
    IN_PROGRESS: ["COMPLETED", "CANCELLED"],
    COMPLETED: [],
    CANCELLED: [],
    NO_SHOW: [],
};
export class Appointment {
    props;
    constructor(props) {
        this.props = props;
    }
    static create(input) {
        const now = new Date();
        return new Appointment({
            id: uuidv7(),
            tenantId: input.tenantId,
            patientId: input.patientId,
            locationId: input.locationId,
            departmentId: input.departmentId ?? null,
            clinicianId: input.clinicianId ?? null,
            status: "PENDING",
            queueNumber: null,
            reason: input.reason ?? null,
            scheduledAt: new Date(input.scheduledAt),
            durationMinutes: input.durationMinutes ?? 30,
            checkInAt: null,
            checkOutAt: null,
            notes: input.notes ?? null,
            metadata: input.metadata ?? null,
            createdAt: now,
            updatedAt: now,
            deletedAt: null,
            location: null,
            department: null,
            clinician: null,
        });
    }
    static reconstitute(props) {
        return new Appointment(props);
    }
    get queueNumber() {
        return this.props.queueNumber;
    }
    get id() {
        return this.props.id;
    }
    get tenantId() {
        return this.props.tenantId;
    }
    get patientId() {
        return this.props.patientId;
    }
    get locationId() {
        return this.props.locationId;
    }
    get departmentId() {
        return this.props.departmentId;
    }
    get clinicianId() {
        return this.props.clinicianId;
    }
    get status() {
        return this.props.status;
    }
    get scheduledAt() {
        return this.props.scheduledAt;
    }
    get durationMinutes() {
        return this.props.durationMinutes;
    }
    get location() {
        return this.props.location;
    }
    get department() {
        return this.props.department;
    }
    get clinician() {
        return this.props.clinician;
    }
    get endsAt() {
        return new Date(this.props.scheduledAt.getTime() + this.props.durationMinutes * 60_000);
    }
    assertTransition(to) {
        const allowed = ALLOWED_TRANSITIONS[this.props.status];
        if (!allowed.includes(to)) {
            throw new InvalidAppointmentStatusTransitionError(this.props.status, to);
        }
    }
    confirm() {
        this.assertTransition("CONFIRMED");
        this.props.status = "CONFIRMED";
        this.props.updatedAt = new Date();
    }
    checkIn(queueNumber) {
        this.assertTransition("CHECKED_IN");
        this.props.status = "CHECKED_IN";
        this.props.checkInAt = new Date();
        this.props.queueNumber = queueNumber;
        this.props.updatedAt = new Date();
    }
    start() {
        this.assertTransition("IN_PROGRESS");
        this.props.status = "IN_PROGRESS";
        this.props.updatedAt = new Date();
    }
    complete() {
        this.assertTransition("COMPLETED");
        this.props.status = "COMPLETED";
        this.props.checkOutAt = new Date();
        this.props.updatedAt = new Date();
    }
    cancel(reason) {
        this.assertTransition("CANCELLED");
        this.props.status = "CANCELLED";
        if (reason)
            this.props.notes = reason;
        this.props.updatedAt = new Date();
    }
    markNoShow() {
        this.assertTransition("NO_SHOW");
        this.props.status = "NO_SHOW";
        this.props.updatedAt = new Date();
    }
    reschedule(input) {
        if (this.props.status !== "PENDING" && this.props.status !== "CONFIRMED") {
            throw new InvalidAppointmentStatusTransitionError(this.props.status, "PENDING");
        }
        this.props.scheduledAt = input.scheduledAt;
        if (input.durationMinutes !== undefined) {
            this.props.durationMinutes = input.durationMinutes;
        }
        this.props.status = "PENDING";
        this.props.updatedAt = new Date();
    }
    updateDetails(input) {
        if (input.reason !== undefined)
            this.props.reason = input.reason;
        if (input.notes !== undefined)
            this.props.notes = input.notes;
        if (input.clinicianId !== undefined)
            this.props.clinicianId = input.clinicianId;
        if (input.departmentId !== undefined)
            this.props.departmentId = input.departmentId;
        this.props.updatedAt = new Date();
    }
    softDelete() {
        this.props.deletedAt = new Date();
        this.props.updatedAt = new Date();
    }
    toProps() {
        return this.props;
    }
}
//# sourceMappingURL=appointment.entity.js.map