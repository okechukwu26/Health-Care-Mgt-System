import { EncounterStatus } from "../../../generated/prisma/enums";
import { DomainError } from "../../../shared/kernel/domainError";
export declare class EncounterAlreadyClosedError extends DomainError {
    readonly statusCode = 409;
    readonly code = "ENCOUNTER_ALREADY_CLOSED";
    constructor(id: string);
}
export interface EncounterProps {
    id: string;
    tenantId: string;
    patientId: string;
    status: EncounterStatus;
}
export declare class Encounter {
    private props;
    private constructor();
    static reconstitute(props: EncounterProps): Encounter;
    close(): void;
    get id(): string;
    get patientId(): string;
    toProps(): Readonly<EncounterProps>;
}
//# sourceMappingURL=encounter.entity.d.ts.map