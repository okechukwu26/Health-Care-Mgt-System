import { LocationProps } from "../../location/domain/location.entity";
import { TenantProps } from "../../tenant/domain/tenant.entity";
import { v7 as uuidv7 } from "uuid";
export interface departmentProps {
  id: string;
  tenantId: string;
  locationId?: string;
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
  locationId?: string;
}

export class DepartmentEntity {
  constructor(private props: departmentProps) {}
  static create(input: createDepartmentInput) {
    return new DepartmentEntity({
      id: uuidv7(),
      name: input.name,
      code: input.code,
      ...(input.description && {
        description: input.description,
      }),
      isActive: input.isActive,
      tenantId: input.tenantId,
      ...(input.locationId && {
        locationId: input.locationId,
      }),
      tenant: null,
      location: null,
      deleteAt: null,
    });
  }
  static reconstitute(props: departmentProps): DepartmentEntity {
    return new DepartmentEntity(props);
  }
  deleteDepartment(): void {
    this.props.isActive = false;
    this.props.deleteAt = new Date();
  }
  activate(): void {
    this.props.isActive = true;
    this.props.deleteAt = null;
  }

  get id(): string {
    return this.props.id;
  }
  get name(): string {
    return this.props.name;
  }
  get code(): string {
    return this.props.code;
  }
  get description(): string | undefined {
    return this.props.description;
  }
  get isActive(): boolean {
    return this.props.isActive;
  }
  get tenantId(): string {
    return this.props.tenantId;
  }
  get locationId(): string | undefined {
    return this.props.locationId;
  }
  get deletedAt(): Date | null {
    return this.props.deleteAt;
  }
  get tenant(): TenantProps | null {
    return this.props.tenant;
  }
  get location(): LocationProps | null {
    return this.props.location;
  }

  toProps(): Readonly<departmentProps> {
    return this.props;
  }
}
