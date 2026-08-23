import { DomainError } from "../../../shared/kernel/domainError";
export class EncounterAlreadyClosedError extends DomainError {
    statusCode = 409;
    code = "ENCOUNTER_ALREADY_CLOSED";
    constructor(id) {
        super(`Encounter "${id}" is already closed`);
    }
}
export class Encounter {
    props;
    constructor(props) {
        this.props = props;
    }
    static reconstitute(props) {
        return new Encounter(props);
    }
    close() {
        if (this.props.status === "CLOSED") {
            throw new EncounterAlreadyClosedError(this.props.id);
        }
        this.props.status = "CLOSED";
    }
    get id() {
        return this.props.id;
    }
    get patientId() {
        return this.props.patientId;
    }
    toProps() {
        return this.props;
    }
}
//# sourceMappingURL=encounter.entity.js.map