import { v7 as uuidv7 } from "uuid";
import { StaffProfileInactiveError } from "./staffProfile.errors";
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

export class StaffProfile {
  private constructor(private props: StaffProfileProps) {}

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
  }): StaffProfile {
    const now = new Date();

    return new StaffProfile({
      id: uuidv7(),
      tenantId: input.tenantId,
      membershipId: input.membershipId,
      employeeNo: input.employeeNo,
      locationId: input.locationId ?? null,
      departmentId: input.departmentId ?? null,
      jobTitle: input.jobTitle ?? null,
      specialty: input.specialty ?? null,
      licenseNumber: input.licenseNumber ?? null,
      employmentType: input.employmentType ?? null,
      hireDate: input.hireDate ?? null,
      terminationDate: null,
      isActive: true,
      createdAt: now,
      updatedAt: now,
      deletedAt: null,
      location: null,
      department: null,
      membership: null,
    });
  }

  static reconstitute(props: StaffProfileProps): StaffProfile {
    return new StaffProfile(props);
  }

  get id(): string {
    return this.props.id;
  }
  get tenantId(): string {
    return this.props.tenantId;
  }
  get membershipId(): string {
    return this.props.membershipId;
  }
  get employeeNo(): string {
    return this.props.employeeNo;
  }
  get locationId(): string | null {
    return this.props.locationId;
  }
  get departmentId(): string | null {
    return this.props.departmentId;
  }
  get jobTitle(): string | null {
    return this.props.jobTitle;
  }
  get specialty(): string | null {
    return this.props.specialty;
  }
  get licenseNumber(): string | null {
    return this.props.licenseNumber;
  }
  get employmentType(): string | null {
    return this.props.employmentType;
  }
  get hireDate(): Date | null {
    return this.props.hireDate;
  }
  get terminationDate(): Date | null {
    return this.props.terminationDate;
  }
  get isActive(): boolean {
    return this.props.isActive;
  }
  get deletedAt(): Date | null {
    return this.props.deletedAt;
  }
  get location(): LocationProps | null {
    return this.props.location;
  }
  get department(): departmentProps | null {
    return this.props.department;
  }
  get membership(): MembershipProps | null {
    return this.props.membership;
  }

  assertActive(): void {
    if (!this.props.isActive || this.props.deletedAt) {
      throw new StaffProfileInactiveError();
    }
  }

  updateDetails(input: {
    jobTitle?: string | null;
    specialty?: string | null;
    licenseNumber?: string | null;
    employmentType?: string | null;
    locationId?: string | null;
    departmentId?: string | null;
    hireDate?: Date | string | null;
    isActive?: boolean;
  }): void {
    if (input.jobTitle !== undefined) this.props.jobTitle = input.jobTitle;
    if (input.specialty !== undefined) this.props.specialty = input.specialty;
    if (input.hireDate !== undefined)
      this.props.hireDate = input.hireDate ? new Date(input.hireDate) : null;
    if (input.licenseNumber !== undefined)
      this.props.licenseNumber = input.licenseNumber;
    if (input.employmentType !== undefined)
      this.props.employmentType = input.employmentType;
    if (input.locationId !== undefined)
      this.props.locationId = input.locationId;
    if (input.departmentId !== undefined)
      this.props.departmentId = input.departmentId;
    if (input.isActive !== undefined) {
      this.props.isActive = input.isActive;
      this.props.terminationDate = input.isActive
        ? null
        : (this.props.terminationDate ?? new Date());
    }
    this.props.updatedAt = new Date();
  }

  terminate(terminationDate: Date = new Date()): void {
    this.props.isActive = false;
    this.props.terminationDate = terminationDate;
    this.props.updatedAt = new Date();
  }

  reactivate(): void {
    this.props.isActive = true;
    this.props.terminationDate = null;
    this.props.updatedAt = new Date();
  }

  softDelete(): void {
    this.props.deletedAt = new Date();
    this.props.isActive = false;
    this.props.updatedAt = new Date();
  }

  toJSON(): Readonly<StaffProfileProps> {
    return { ...this.props };
  }

  toProps(): Readonly<StaffProfileProps> {
    return this.props;
  }
}
