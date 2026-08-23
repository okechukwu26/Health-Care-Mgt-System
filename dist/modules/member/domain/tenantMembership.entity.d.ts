export type MembershipRole = "OWNER" | "ADMIN" | "MEMBER";
export type MembershipStatus = "ACTIVE" | "INVITED" | "SUSPENDED";
export interface MembershipProps {
    id: string;
    userId: string;
    tenantId: string;
    role: MembershipRole;
    status: MembershipStatus;
    createdAt: Date;
    updatedAt: Date;
}
export declare class TenantMembership {
    private props;
    private constructor();
    static create(input: {
        userId: string;
        tenantId: string;
        role?: MembershipRole;
        status?: MembershipStatus;
    }): TenantMembership;
    static reconstitute(props: MembershipProps): TenantMembership;
    assertActive(): void;
    activate(): void;
    suspend(): void;
    get id(): string;
    get userId(): string;
    get tenantId(): string;
    get role(): MembershipRole;
    get status(): MembershipStatus;
    toProps(): Readonly<MembershipProps>;
}
//# sourceMappingURL=tenantMembership.entity.d.ts.map