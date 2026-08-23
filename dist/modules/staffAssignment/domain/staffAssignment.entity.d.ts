import { LocationProps } from "../../location/domain/location.entity";
import { departmentProps } from "../../department/domain/department.entity";
import { MembershipProps } from "../../member/domain/membership.entity";
import { StaffProfileProps } from "../../staffProfile/domain/staffProfile.entity";
export interface StaffAssignmentProps {
    id: string;
    tenantId: string;
    staffProfileId: string;
    locationId: string;
    departmentId: string | null;
    isPrimary: boolean;
    isActive: boolean;
    startDate: Date;
    endDate: Date | null;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
    location: LocationProps | null;
    department: departmentProps | null;
    membership: MembershipProps | null;
    staffProfile: StaffProfileProps | null;
}
export declare class StaffAssignment {
    private props;
    private constructor();
    static create(input: {
        tenantId: string;
        staffProfileId: string;
        locationId: string;
        departmentId?: string;
        isPrimary?: boolean;
        startDate?: Date;
    }): StaffAssignment;
    static reconstitute(props: StaffAssignmentProps): StaffAssignment;
    get id(): string;
    get tenantId(): string;
    get staffProfileId(): string;
    get locationId(): string;
    get departmentId(): string | null;
    get isPrimary(): boolean;
    get isActive(): boolean;
    get startDate(): Date;
    get endDate(): Date | null;
    get location(): LocationProps | null;
    get department(): departmentProps | null;
    get membership(): MembershipProps | null;
    get staffProfile(): StaffProfileProps | null;
    makePrimary(): void;
    makeSecondary(): void;
    end(endDate?: Date): void;
    softDelete(): void;
    toProps(): Readonly<StaffAssignmentProps>;
}
//# sourceMappingURL=staffAssignment.entity.d.ts.map