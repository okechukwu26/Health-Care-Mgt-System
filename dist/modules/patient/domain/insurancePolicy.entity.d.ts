export interface InsurancePolicyProps {
    id: string;
    tenantId: string;
    patientId: string;
    providerName: string;
    planName: string | null;
    policyNumber: string;
    memberNumber: string | null;
    groupNumber: string | null;
    isPrimary: boolean;
    startDate: Date | null;
    endDate: Date | null;
    metadata: Record<string, unknown> | null;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
}
export declare class InsurancePolicy {
    private props;
    private constructor();
    static create(input: {
        tenantId: string;
        patientId: string;
        providerName: string;
        planName?: string;
        policyNumber: string;
        memberNumber?: string;
        groupNumber?: string;
        isPrimary?: boolean;
        startDate?: Date;
        endDate?: Date;
        metadata?: Record<string, unknown>;
    }): InsurancePolicy;
    static reconstitute(props: InsurancePolicyProps): InsurancePolicy;
    get id(): string;
    get patientId(): string;
    get isPrimary(): boolean;
    makePrimary(): void;
    makeSecondary(): void;
    updateDetails(input: {
        providerName?: string;
        planName?: string;
        policyNumber?: string;
        memberNumber?: string;
        groupNumber?: string;
        startDate?: Date;
        endDate?: Date;
        metadata?: Record<string, unknown>;
    }): void;
    softDelete(): void;
    toProps(): Readonly<InsurancePolicyProps>;
}
//# sourceMappingURL=insurancePolicy.entity.d.ts.map