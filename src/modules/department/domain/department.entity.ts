import { LocationProps } from "../../location/domain/location.entity";
import { TenantProps } from "../../tenant/domain/tenant.entity";
import { v7 as uuidv7 } from "uuid";

export interface DepartmentImageProps {
  id?: string;
  url: string;
  fileName?: string;
  mimeType?: string;
  size?: number;
  sortOrder?: number;
  isPrimary?: boolean;
}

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
  departmentImages?: DepartmentImageProps[];
  memberCreatedById: string;
  memberCreatedBy: {
    user: {
      firstName: string;
      lastName: string;
      id: string;
    };
  } | null;
}

export interface createDepartmentInput {
  name: string;
  code: string;
  description?: string;
  isActive: boolean;
  tenantId: string;
  locationId: string;
  departmentImages?: DepartmentImageProps[];
  memberCreatedById: string;
}

export class DepartmentEntity {
  constructor(private props: departmentProps) {}
  static create(input: createDepartmentInput) {
    console.log(input);
    return new DepartmentEntity({
      id: uuidv7(),
      name: input.name,
      code: input.code,
      ...(input.description && {
        description: input.description,
      }),
      isActive: input.isActive,
      tenantId: input.tenantId,

      locationId: input.locationId,
      memberCreatedById: input.memberCreatedById,
      tenant: null,
      location: null,
      deleteAt: null,

      ...(input.departmentImages?.length && {
        departmentImages: input.departmentImages,
      }),
      memberCreatedBy: null,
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
  get locationId(): string {
    return this.props.locationId;
  }
  get memberCreatedById(): string {
    return this.props.memberCreatedById;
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
  get departmentImages(): DepartmentImageProps[] | undefined {
    return this.props.departmentImages;
  }

  toProps(): Readonly<departmentProps> {
    return this.props;
  }
}
