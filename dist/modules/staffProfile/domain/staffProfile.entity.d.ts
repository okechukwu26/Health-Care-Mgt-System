import { LocationProps } from "../../location/domain/location.entity";
import { departmentProps } from "../../department/domain/department.entity";
import { MembershipProps } from "../../member/domain/membership.entity";
export interface StaffProfileProps {
    id: string;
    tenantId: string;
    membershipId: string;
    employeeNo: string;
    locationId: string | null;
    departmentId: string | null;
    jobTitle: string | null;
    specialty: string | null;
    licenseNumber: string | null;
    employmentType: string | null;
    hireDate: Date | null;
    terminationDate: Date | null;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
    location: LocationProps | null;
    department: departmentProps | null;
    membership: MembershipProps | null;
}
export declare class StaffProfile {
    private props;
    private constructor();
    static create(input: {
        tenantId: string;
        membershipId: string;
        employeeNo: string;
        locationId?: string;
        departmentId?: string;
        jobTitle?: string;
        specialty?: string;
        licenseNumber?: string;
        employmentType?: string;
        hireDate?: Date;
    }): StaffProfile;
    static reconstitute(props: StaffProfileProps): StaffProfile;
    get id(): string;
    get tenantId(): string;
    get membershipId(): string;
    get employeeNo(): string;
    get locationId(): string | null;
    get departmentId(): string | null;
    get jobTitle(): string | null;
    get specialty(): string | null;
    get licenseNumber(): string | null;
    get employmentType(): string | null;
    get hireDate(): Date | null;
    get terminationDate(): Date | null;
    get isActive(): boolean;
    get deletedAt(): Date | null;
    get location(): LocationProps | null;
    get department(): departmentProps | null;
    get membership(): MembershipProps | null;
    assertActive(): void;
    updateDetails(input: {
        jobTitle?: string;
        specialty?: string;
        licenseNumber?: string;
        employmentType?: string;
        locationId?: string;
        departmentId?: string;
    }): void;
    terminate(terminationDate?: Date): void;
    reactivate(): void;
    softDelete(): void;
    toProps(): Readonly<StaffProfileProps>;
}
//# sourceMappingURL=staffProfile.entity.d.ts.map