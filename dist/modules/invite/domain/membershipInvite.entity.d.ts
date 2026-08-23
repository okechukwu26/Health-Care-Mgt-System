import { InviteStatus, MembershipType } from "../../../generated/prisma/enums";
import { LocationProps } from "../../location/domain/location.entity";
import { departmentProps } from "../../department/domain/department.entity";
export interface MembershipInviteProps {
    id: string;
    tenantId: string;
    type: MembershipType;
    email: string;
    status: InviteStatus;
    firstName: string;
    lastName: string;
    tokenHash: string;
    invitedById: string;
    expiresAt: Date;
    acceptedAt: Date | null;
    acceptedById: string | null;
    membershipId: string | null;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
    roles: MembershipInviteRoles[] | null;
    primaryLocationId?: string;
    primaryDepartmentId?: string;
    primaryLocation?: LocationProps | null;
    primaryDepartment?: departmentProps | null;
}
export interface MembershipInviteRoles {
    id: string;
    membershipInviteId: string;
    locationId?: string;
    roleId: string;
}
export declare class MembershipInvite {
    private props;
    private constructor();
    static create(input: {
        tenantId: string;
        email: string;
        type: MembershipType;
        tokenHash: string;
        invitedById: string;
        firstName: string;
        lastName: string;
        ttlHours?: number;
        primaryLocationId?: string;
        departmentId?: string;
    }): MembershipInvite;
    static reconstitute(props: MembershipInviteProps): MembershipInvite;
    assertRedeemable(now: Date): void;
    resend(newTokenHash: string, ttlHours: number): void;
    accept(acceptedById: string, membershipId: string, now: Date): void;
    revoke(now: Date): void;
    expireIfDue(now: Date): void;
    get id(): string;
    get tenantId(): string;
    get email(): string;
    get type(): MembershipType;
    get status(): InviteStatus;
    get tokenHash(): string;
    get firstName(): string;
    get lastName(): string;
    get invitedById(): string;
    get expiresAt(): Date;
    get membershipId(): string | null;
    get primaryLocationId(): string | undefined;
    get primaryDepartmentId(): string | undefined;
    get acceptedById(): string | null;
    get primaryLocation(): LocationProps | undefined | null;
    get primaryDepartment(): departmentProps | undefined | null;
    get isPending(): boolean;
    get roles(): MembershipInviteRoles[] | null;
    toProps(): Readonly<MembershipInviteProps>;
}
//# sourceMappingURL=membershipInvite.entity.d.ts.map