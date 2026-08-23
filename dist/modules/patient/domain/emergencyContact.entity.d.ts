export interface EmergencyContactProps {
    id: string;
    tenantId: string;
    patientId: string;
    fullName: string;
    relationship?: string | null;
    phone?: string | null;
    email?: string | null;
    address?: string | null;
    isPrimary: boolean;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
}
export declare class EmergencyContact {
    private props;
    private constructor();
    static create(input: {
        tenantId: string;
        patientId: string;
        fullName: string;
        relationship?: string;
        phone?: string;
        email?: string;
        address?: string;
        isPrimary?: boolean;
    }): EmergencyContact;
    static reconstitute(props: EmergencyContactProps): EmergencyContact;
    get id(): string;
    get patientId(): string;
    get fullName(): string;
    get phone(): string | undefined | null;
    get relationship(): string | null | undefined;
    get isPrimary(): boolean;
    makePrimary(): void;
    makeSecondary(): void;
    updateDetails(input: {
        fullName?: string;
        relationship?: string;
        phone?: string;
        email?: string;
        address?: string;
    }): void;
    softDelete(): void;
    toProps(): Readonly<EmergencyContactProps>;
}
//# sourceMappingURL=emergencyContact.entity.d.ts.map