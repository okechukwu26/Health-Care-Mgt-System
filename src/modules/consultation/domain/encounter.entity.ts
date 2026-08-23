import { EncounterStatus } from "../../../generated/prisma/enums";
import { DomainError } from "../../../shared/kernel/domainError";

export class EncounterAlreadyClosedError extends DomainError {
  readonly statusCode = 409;
  readonly code = "ENCOUNTER_ALREADY_CLOSED";
  constructor(id: string) {
    super(`Encounter "${id}" is already closed`);
  }
}

export interface EncounterProps {
  id: string;
  tenantId: string;
  patientId: string;
  status: EncounterStatus; // OPEN | CLOSED — matches the `status` field in encounter.prisma
}

export class Encounter {
  private constructor(private props: EncounterProps) {}

  static reconstitute(props: EncounterProps): Encounter {
    return new Encounter(props);
  }

  close(): void {
    if (this.props.status === "CLOSED") {
      throw new EncounterAlreadyClosedError(this.props.id);
    }
    this.props.status = "CLOSED";
  }

  get id(): string {
    return this.props.id;
  }
  get patientId(): string {
    return this.props.patientId;
  }
  toProps(): Readonly<EncounterProps> {
    return this.props;
  }
}
