import { BadRequestError } from "../../../errors";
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
  description?: string | undefined;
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

export interface updateDepartmentInput {
  name?: string;
  description?: string | null;
  locationId?: string;
  isActive?: boolean;

  newImages?: DepartmentImageProps[];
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

  update(input: updateDepartmentInput): void {
    if (this.props.deleteAt) {
      throw new BadRequestError("Cannot update a deleted department.");
    }

    if (input.name !== undefined) {
      DepartmentEntity.assertValidName(input.name);
      this.props.name = input.name.trim();
    }

    if (input.description !== undefined) {
      this.props.description = input.description ?? undefined;
    }

    if (input.locationId !== undefined) {
      this.props.locationId = input.locationId;
    }

    if (input.isActive !== undefined) {
      this.props.isActive = input.isActive;
    }

    if (input.newImages?.length) {
      this.updateImages(input.newImages ?? []);
    }
  }
  private updateImages(newImages: DepartmentImageProps[]): void {
    const current = this.props.departmentImages ?? [];

    const additions: DepartmentImageProps[] = newImages.map((img, idx) => ({
      id: img.id ?? uuidv7(),
      url: img.url,
      fileName: img.fileName!,
      mimeType: img.mimeType!,
      size: img.size!,
      sortOrder: current.length + idx,
      isPrimary: false,
    }));

    const merged = [...current, ...additions];

    if (merged.length > 0 && !merged.some((img) => img.isPrimary)) {
      let image = merged[0] as DepartmentImageProps;
      image.isPrimary = true;
      merged[0] = image;
    }

    this.props.departmentImages = merged;
  }

  private static assertValidName(name: string): void {
    if (!name || name.trim().length < 2) {
      throw new BadRequestError(
        "Department name must be at least 2 characters.",
      );
    }
  }

  deleteDepartment(): void {
    if (this.props.deleteAt) {
      throw new BadRequestError("Department is already deleted.");
    }
    this.props.isActive = false;
    this.props.deleteAt = new Date();
  }

  deactivate(): void {
    if (!this.props.isActive) {
      throw new BadRequestError("Department is already inactive.");
    }
    this.props.isActive = false;
  }

  reactivate(): void {
    if (this.props.isActive) {
      throw new BadRequestError("Department is already active.");
    }
    if (this.props.deleteAt) {
      throw new BadRequestError(
        "Cannot reactivate a deleted department. Restore it first.",
      );
    }
    this.props.isActive = true;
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
