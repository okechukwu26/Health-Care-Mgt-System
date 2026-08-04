import { Patient as PrismaPatientRow } from '@prisma/client';
import { prisma } from '../../../shared/kernel/prisma';
import { currentTenantId } from '../../../shared/kernel/tenantContext';
import { Patient } from '../domain/patient.entity';
import { PatientRepository } from '../domain/patient.repository';

export class PrismaPatientRepository implements PatientRepository {
  async findById(id: string): Promise<Patient | null> {
    const row = await prisma.patient.findFirst({
      where: { id, tenantId: currentTenantId(), deletedAt: null },
    });
    return row ? this.toDomain(row) : null;
  }

  async findByMedicalRecordNo(medicalRecordNo: string): Promise<Patient | null> {
    const row = await prisma.patient.findFirst({
      where: { medicalRecordNo, tenantId: currentTenantId(), deletedAt: null },
    });
    return row ? this.toDomain(row) : null;
  }

  async save(patient: Patient): Promise<void> {
    const props = patient.toProps();
    await prisma.patient.upsert({
      where: { id: props.id },
      create: {
        id: props.id,
        tenantId: props.tenantId,
        medicalRecordNo: props.medicalRecordNo,
        firstName: props.firstName,
        lastName: props.lastName,
        otherNames: props.otherNames ?? undefined,
        dateOfBirth: props.dateOfBirth ?? undefined,
        sex: props.sex,
        gender: props.gender,
        email: props.email ?? undefined,
        phone: props.phone ?? undefined,
      },
      update: {
        firstName: props.firstName,
        lastName: props.lastName,
        email: props.email ?? undefined,
        phone: props.phone ?? undefined,
        deletedAt: props.deletedAt ?? undefined,
        updatedAt: props.updatedAt,
      },
    });
  }

  private toDomain(row: PrismaPatientRow): Patient {
    return Patient.reconstitute({
      id: row.id,
      tenantId: row.tenantId,
      medicalRecordNo: row.medicalRecordNo,
      firstName: row.firstName,
      lastName: row.lastName,
      otherNames: row.otherNames,
      dateOfBirth: row.dateOfBirth,
      sex: row.sex,
      gender: row.gender,
      email: row.email,
      phone: row.phone,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt,
    });
  }
}
