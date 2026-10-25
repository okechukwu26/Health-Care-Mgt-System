import { v7 as uuidv7 } from "uuid";
import {
  PatientAlreadyDeceasedError,
  PatientTransferredOutError,
} from "./patient.errors";
import { Gender, PatientStatus, Sex } from "../../../generated/prisma/enums";
import { MembershipProps } from "../../member/domain/membership.entity";
import { LocationProps } from "../../location/domain/location.entity";
import { PatientAccountProps } from "../../patientAccount/domain/patientAccount.entity";

export interface PatientProps {
  id: string;
  tenantId: string;
  medicalRecordNo: string;
  firstName: string;
  lastName: string;
  otherNames: string | null;
  dateOfBirth: Date | null;
  sex: Sex;
  gender: Gender;
  bloodGroup: string | null;
  maritalStatus?: string;
  genotype?: string;
  phone: string | null;
  email: string | null;
  address: string | null;
  city: string | null;
  nationality: string | null;
  language: string | null;
  religion: string | null;
  patientImage: string | null;
  stateProvince: string | null;
  postalCode: string | null;
  country: string | null;
  primaryLocationId: string | null;
  registeredByMembershipId: string | null;
  status: PatientStatus;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
  registerByMembership: MembershipProps | null;
  primaryLocation: LocationProps | null;
  patientAccount: PatientAccountProps | null;
}

export class Patient {
  private constructor(private props: PatientProps) {}

  static create(input: {
    tenantId: string;
    medicalRecordNo: string;
    firstName: string;
    lastName: string;
    otherNames?: string;
    dateOfBirth?: Date;
    sex?: Sex;
    gender?: Gender;
    bloodGroup?: string | null;
    maritalStatus?: string;
    genotype?: string;
    phone?: string | null;
    email?: string | null;
    address?: string | null;
    city?: string | null;
    nationality?: string | null;
    language?: string | null;
    religion?: string | null;
    patientImage?: string | null;
    stateProvince?: string | null;
    postalCode?: string | null;
    country?: string | null;
    primaryLocationId?: string;
    registeredByMembershipId: string;
    status?: PatientStatus;
  }): Patient {
    const now = new Date();
    return new Patient({
      id: uuidv7(),
      tenantId: input.tenantId,
      medicalRecordNo: input.medicalRecordNo,
      firstName: input.firstName,
      lastName: input.lastName,
      otherNames: input.otherNames ?? null,
      dateOfBirth: input.dateOfBirth ?? null,
      sex: input.sex ?? "UNKNOWN",
      gender: input.gender ?? "UNKNOWN",
      bloodGroup: input.bloodGroup ?? null,
      phone: input.phone ?? null,
      email: input.email ?? null,
      address: input.address ?? null,
      ...(input.maritalStatus && {
        maritalStatus: input.maritalStatus ?? null,
      }),
      patientAccount: null,
      city: input.city ?? null,
      stateProvince: input.stateProvince ?? null,
      postalCode: input.postalCode ?? null,
      country: input.country ?? null,
      ...(input.genotype && {
        genotype: input.genotype,
      }),
      primaryLocationId: input.primaryLocationId ?? null,
      registeredByMembershipId: input.registeredByMembershipId ?? null,
      status: input.status ?? "ACTIVE",
      nationality: input.nationality ?? null,
      religion: input.religion ?? null,
      language: input.language ?? null,
      patientImage: input.patientImage ?? null,
      createdAt: now,
      updatedAt: now,
      deletedAt: null,
      primaryLocation: null,
      registerByMembership: null,
    });
  }

  static reconstitute(props: PatientProps): Patient {
    return new Patient(props);
  }

  get id(): string {
    return this.props.id;
  }
  get tenantId(): string {
    return this.props.tenantId;
  }
  get medicalRecordNo(): string {
    return this.props.medicalRecordNo;
  }
  get firstName(): string {
    return this.props.firstName;
  }
  get lastName(): string {
    return this.props.lastName;
  }
  get otherNames(): string | null {
    return this.props.otherNames;
  }
  get sex(): Sex {
    return this.props.sex;
  }
  get gender(): Gender {
    return this.props.gender;
  }
  get dateOfBirth(): Date | null {
    return this.props.dateOfBirth;
  }
  get maritalStatus(): string | undefined {
    return this.props.maritalStatus;
  }
  get genotype(): string | undefined {
    return this.props.genotype;
  }
  get phone(): string | null {
    return this.props.phone;
  }
  get email(): string | null {
    return this.props.email;
  }
  get address(): string | null {
    return this.props.address;
  }
  get city(): string | null {
    return this.props.city;
  }
  get nationality(): string | null {
    return this.props.nationality;
  }
  get patientAccount(): PatientAccountProps | null {
    return this.props.patientAccount;
  }
  get religion(): string | null {
    return this.props.religion;
  }
  get country(): string | null {
    return this.props.country;
  }
  get stateProvince(): string | null {
    return this.props.stateProvince;
  }
  get postalCode(): string | null {
    return this.props.postalCode;
  }
  get status(): PatientStatus {
    return this.props.status;
  }
  get primaryLocationId(): string | null {
    return this.props.primaryLocationId;
  }
  get primaryLocation(): LocationProps | null {
    return this.props.primaryLocation;
  }
  get registerByMembership(): MembershipProps | null {
    return this.props.registerByMembership;
  }
  get deletedAt(): Date | null {
    return this.props.deletedAt;
  }
  get createdAt(): Date | null {
    return this.props.createdAt;
  }

  updateDemographics(input: {
    firstName?: string;
    lastName?: string;
    dateOfBirth?: Date;
    sex?: Sex;
    gender?: Gender;
    bloodGroup?: string;
    phone?: string;
    email?: string;
    address?: string;
    nationality?: string;
    religion?: string;
    patientImage?: string;
    language?: string;
    otherNames?: string;
    maritalStatus?: string;
    genotype?: string;
    city?: string;
    stateProvince?: string;
    postalCode?: string;
    country?: string;
    primaryLocationId?: string;
  }): void {
    this.assertNotTransferredOut();
    if (input.firstName !== undefined) this.props.firstName = input.firstName;
    if (input.lastName !== undefined) this.props.lastName = input.lastName;
    if (input.otherNames !== undefined) this.props.otherNames = input.otherNames;
    if (input.dateOfBirth !== undefined)
      this.props.dateOfBirth = input.dateOfBirth;
    if (input.sex !== undefined) this.props.sex = input.sex;
    if (input.gender !== undefined) this.props.gender = input.gender;
    if (input.bloodGroup !== undefined)
      this.props.bloodGroup = input.bloodGroup;
    if (input.genotype !== undefined)
      this.props.genotype = input.genotype;
    if (input.phone !== undefined) this.props.phone = input.phone;
    if (input.email !== undefined) this.props.email = input.email;
    if (input.address !== undefined) this.props.address = input.address;
    if (input.patientImage !== undefined)
      this.props.patientImage = input.patientImage;

    if (input.city !== undefined) this.props.city = input.city;
    if (input.stateProvince !== undefined)
      this.props.stateProvince = input.stateProvince;
    if (input.postalCode !== undefined)
      this.props.postalCode = input.postalCode;
    if (input.country !== undefined) this.props.country = input.country;
    if (input.religion !== undefined) this.props.religion = input.religion;
    if (input.nationality !== undefined)
      this.props.nationality = input.nationality;
    if (input.maritalStatus !== undefined)
      this.props.maritalStatus = input.maritalStatus;
    if (input.primaryLocationId !== undefined)
      this.props.primaryLocationId = input.primaryLocationId;
    this.props.updatedAt = new Date();
  }

  markInactive(): void {
    this.assertNotTransferredOut();
    this.props.status = "INACTIVE";
    this.props.updatedAt = new Date();
  }

  markActive(): void {
    this.assertNotTransferredOut();
    this.props.status = "ACTIVE";
    this.props.updatedAt = new Date();
  }

  markDeceased(): void {
    this.assertNotTransferredOut();
    if (this.props.status === "DECEASED") {
      throw new PatientAlreadyDeceasedError();
    }
    this.props.status = "DECEASED";
    this.props.updatedAt = new Date();
  }

  softDelete(): void {
    this.assertNotTransferredOut();
    this.props.deletedAt = new Date();
    this.props.updatedAt = new Date();
  }

  assertNotTransferredOut(): void {
    if (this.props.status === "TRANSFERRED_OUT") {
      throw new PatientTransferredOutError();
    }
  }

  toProps(): Readonly<PatientProps> {
    return this.props;
  }
}
