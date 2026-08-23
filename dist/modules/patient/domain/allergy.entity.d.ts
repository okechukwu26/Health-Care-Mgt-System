export type AllergySeverity = "MILD" | "MODERATE" | "SEVERE" | "LIFE_THREATENING";
export interface AllergyProps {
    id: string;
    tenantId: string;
    patientId: string;
    substance: string;
    reaction: string | null;
    severity: AllergySeverity;
    notedAt: Date;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
}
export declare class Allergy {
    private props;
    private constructor();
    static create(input: {
        tenantId: string;
        patientId: string;
        substance: string;
        reaction?: string;
        severity?: AllergySeverity;
        notedAt?: Date;
    }): Allergy;
    static reconstitute(props: AllergyProps): Allergy;
    get id(): string;
    get patientId(): string;
    get isActive(): boolean;
    updateDetails(input: {
        substance?: string;
        reaction?: string;
        severity?: AllergySeverity;
        notedAt?: Date;
    }): void;
    deactivate(): void;
    reactivate(): void;
    softDelete(): void;
    toProps(): Readonly<AllergyProps>;
}
//# sourceMappingURL=allergy.entity.d.ts.map