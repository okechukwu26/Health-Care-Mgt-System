import { LocationProps } from "../../location/domain/location.entity";
import { TenantProps } from "../../tenant/domain/tenant.entity";
export interface departmentProps {
    id: string;
    tenantId: string;
    locationId: string;
    code: string;
    name: string;
    description?: string;
    isActive: boolean;
    tenant: TenantProps | null;
    location: LocationProps | null;
    deleteAt: Date | null;
}
export interface createDepartmentInput {
    name: string;
    code: string;
    description?: string;
    isActive: boolean;
    tenantId: string;
    locationId: string;
}
export declare class DepartmentEntity {
    private props;
    constructor(props: departmentProps);
    static create(input: createDepartmentInput): DepartmentEntity;
    static reconstitute(props: departmentProps): DepartmentEntity;
    deleteDepartment(): void;
    activate(): void;
    get id(): string;
    get name(): string;
    get code(): string;
    get description(): string | undefined;
    get isActive(): boolean;
    get tenantId(): string;
    get locationId(): string;
    get deletedAt(): Date | null;
    get tenant(): TenantProps | null;
    get location(): LocationProps | null;
    toProps(): Readonly<departmentProps>;
}
//# sourceMappingURL=department.entity.d.ts.map