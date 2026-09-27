import { Patient, PatientProps } from "../domain/patient.entity";
import { PatientRepository } from "../domain/patient.repository";
import {
  PatientNotFoundError,
  PatientTransferredOutError,
} from "../domain/patient.errors";
import {
  Gender,
  PatientStatus,
  Prisma,
} from "../../../generated/prisma/client";

export class GetPatientUseCase {
  constructor(private repo: PatientRepository) {}

  async execute(id: string, tenanntId: string): Promise<PatientProps> {
    const patient = await this.repo.find(id, tenanntId);
    if (!patient) throw new PatientNotFoundError();
    if (patient.status === "TRANSFERRED_OUT") {
      throw new PatientTransferredOutError();
    }
    return patient;
  }
  async getAllPatientTenant(input: {
    tenantId: string;
    page: number;
    limit: number;
    search: string;
    status: PatientStatus;
    gender: Gender;
    locationId: string;
    createdById: string;
  }) {
    const {
      tenantId,
      page,
      limit,
      search,
      status,
      gender,
      locationId,
      createdById,
    } = input;
    let where: Prisma.PatientWhereInput = {
      deletedAt: null,
      tenantId,
    };
    if (search) {
      where.OR = [
        {
          medicalRecordNo: {
            contains: search,
          },
        },
        {
          firstName: {
            contains: search,
          },
        },
        {
          lastName: {
            contains: search,
          },
        },
        {
          nationality: {
            contains: search,
          },
        },
        {
          religion: {
            contains: search,
          },
        },
        {
          bloodGroup: {
            contains: search,
          },
        },
        {
          country: {
            contains: search,
          },
        },
        {
          city: {
            contains: search,
          },
        },
        {
          email: {
            contains: search,
          },
        },
        {
          stateProvince: {
            contains: search,
          },
        },
        {
          maritalStatus: {
            contains: search,
          },
        },
        {
          genotype: {
            contains: search,
          },
        },
        {
          language: {
            contains: search,
          },
        },
        {
          registeredByMembership: {
            user: {
              firstName: {
                contains: search,
              },
            },
          },
        },
        {
          registeredByMembership: {
            user: {
              lastName: {
                contains: search,
              },
            },
          },
        },
      ];
    }
    if (status) {
      where.status = status;
    }
    if (gender) {
      where.gender = gender;
    }
    if (locationId) {
      where.primaryLocationId = locationId;
    }
    if (createdById) {
      where.registeredByMembershipId = createdById;
    }
    const include: Prisma.PatientInclude = {
      patientAccount: true,
      registeredByMembership: {
        select: {
          id: true,
          user: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              email: true,
            },
          },
        },
      },
      primaryLocation: {
        select: {
          id: true,
          name: true,
          code: true,
          country: true,
          city: true,
          state: true,
          addressLine1: true,
          addressLine2: true,
          email: true,
        },
      },
    };
    if (!page || !limit) {
      return this.repo.getTenantPatients(where, include);
    }

    return this.repo.getPaginatedTenantPatients(
      Number(page),
      Number(limit),
      where,
      include,
    );
  }
}
