import { v7 as uuidv7 } from "uuid";
import { EncounterAlreadyClosedError } from "./encounter.errors";
export class Encounter {
    props;
    constructor(props) {
        this.props = props;
    }
    static create(input) {
        const now = new Date();
        return new Encounter({
            id: uuidv7(),
            tenantId: input.tenantId,
            patientId: input.patientId,
            appointmentId: input.appointmentId ?? null,
            ...(input.locationId && {
                locationId: input.locationId,
            }),
            ...(input.departmentId && {
                departmentId: input.departmentId ?? null,
            }),
            ...(input.clinicianId && {
                clinicianId: input.clinicianId ?? null,
            }),
            type: input.type ?? "OUTPATIENT",
            status: "OPEN",
            ...(input.chiefComplaint && {
                chiefComplaint: input.chiefComplaint ?? null,
            }),
            history: null,
            examinationNotes: null,
            assessment: null,
            plan: null,
            followUpDate: null,
            startedAt: now,
            endedAt: null,
            createdAt: now,
            updatedAt: now,
            deletedAt: null,
            appointment: null,
            department: null,
            location: null,
            patient: null,
            vitalSign: null,
            diagnoses: null,
        });
    }
    static reconstitute(props) {
        return new Encounter(props);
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
    get appointmentId() {
        return this.props.appointmentId;
    }
    get locationId() {
        return this.props.locationId;
    }
    get clinicianId() {
        return this.props.clinicianId;
    }
    get status() {
        return this.props.status;
    }
    get location() {
        return this.props.location;
    }
    get department() {
        return this.props.department;
    }
    get patient() {
        return this.props.patient;
    }
    get appointment() {
        return this.props.appointment;
    }
    get diagnoses() {
        return this.props.diagnoses;
    }
    get vitalSign() {
        return this.props.vitalSign;
    }
    assertOpen() {
        if (this.props.status === "CLOSED")
            throw new EncounterAlreadyClosedError();
    }
    updateNotes(input) {
        this.assertOpen();
        if (input.chiefComplaint !== undefined)
            this.props.chiefComplaint = input.chiefComplaint;
        if (input.history !== undefined)
            this.props.history = input.history;
        if (input.examinationNotes !== undefined)
            this.props.examinationNotes = input.examinationNotes;
        if (input.assessment !== undefined)
            this.props.assessment = input.assessment;
        if (input.plan !== undefined)
            this.props.plan = input.plan;
        if (input.followUpDate !== undefined)
            this.props.followUpDate = input.followUpDate;
        this.props.updatedAt = new Date();
    }
    close() {
        this.assertOpen();
        this.props.status = "CLOSED";
        this.props.endedAt = new Date();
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
//# sourceMappingURL=encounter.entity.js.map