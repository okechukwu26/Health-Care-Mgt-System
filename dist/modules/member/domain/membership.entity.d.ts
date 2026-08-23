import { MembershipType } from "../../../generated/prisma/enums";
import { departmentProps } from "../../department/domain/department.entity";
import { LocationProps } from "../../location/domain/location.entity";
export type MembershipStatus = "ACTIVE" | "INVITED" | "SUSPENDED";
export interface MembershipProps {
    id: string;
    userId: string;
    tenantId: string;
    status: MembershipStatus;
    createdAt: Date;
    updatedAt: Date;
    inviteId?: string;
    type: MembershipType;
    primaryDepartment?: departmentProps;
    primaryLocation?: LocationProps;
    primaryLocationId?: string;
    primaryDepartmentId?: string;
}
export declare class Membership {
    private props;
    private constructor();
    static create(input: {
        userId: string;
        tenantId: string;
        status?: MembershipStatus;
        inviteId?: string;
        type: MembershipType;
        primaryLocationId?: string | undefined;
        primaryDepartmentId?: string | undefined;
    }): Membership;
    static reconstitute(props: MembershipProps): Membership;
    assertActive(): void;
    activate(): void;
    suspend(): void;
    get id(): string;
    get userId(): string;
    get tenantId(): string;
    get inviteId(): string | undefined;
    get type(): MembershipType;
    get status(): MembershipStatus;
    get primaryLocation(): LocationProps | undefined;
    get primaryDepartment(): departmentProps | undefined;
    get primaryLocationId(): string | undefined;
    get primaryDepartmentId(): string | undefined;
    toProps(): Readonly<MembershipProps>;
}
//# sourceMappingURL=membership.entity.d.ts.map