import { PatientAccountRepository } from "../domain/patientAccount.repository";
import { PatientAccountNotFoundError } from "../domain/patientAccount.errors";
import { PatientAccountStatus } from "../../../generated/prisma/enums";
import { Prisma } from "../../../generated/prisma/client";
interface PaginatedPatientAccount {
  page: number;
  limit: number;
  search: string;
  status: PatientAccountStatus;
  tenantId: string;
}
export class GetPatientAccountUseCase {
  constructor(private accountRepo: PatientAccountRepository) {}

  async getByPatientId(patientId: string, tenantId: string) {
    const account = await this.accountRepo.findByPatientId(patientId, tenantId);
    if (!account) throw new PatientAccountNotFoundError(patientId);
    return this.toSafeView(account.toProps());
  }

  async getById(id: string, tenantId: string) {
    const account = await this.accountRepo.findById(id, tenantId);
    if (!account) throw new PatientAccountNotFoundError(id);
    return this.toSafeView(account.toProps());
  }
  async getPaginatedPatientAccount(query: PaginatedPatientAccount) {
    const { page, limit, search, status, tenantId } = query;

    console.log(page, limit);

    let where: Prisma.PatientAccountWhereInput = {
      tenantId,
      deletedAt: null,
    };
    if (search) {
      where.OR = [
        {
          patient: {
            firstName: {
              contains: search,
            },
          },
        },
        {
          patient: {
            lastName: {
              contains: search,
            },
          },
        },
      ];
    }
    if (status) {
      where.status = status;
    }
    const select: Prisma.PatientAccountSelect = {
      id: true,
      email: true,
      status: true,
      emailVerifiedAt: true,
      lastLoginAt: true,
      failedLoginAttempts: true,
      lockedUntil: true,
      createdAt: true,
      updatedAt: true,
      registeredByMembership: {
        select: {
          user: {
            select: {
              firstName: true,
              lastName: true,
              email: true,
            },
          },
        },
      },
      patient: {
        select: {
          id: true,
          medicalRecordNo: true,
          primaryLocation: true,
          firstName: true,
          lastName: true,
          email: true,
          phone: true,
          gender: true,
          dateOfBirth: true,
          bloodGroup: true,
          genotype: true,
          address: true,
          city: true,
          country: true,
          stateProvince: true,
        },
      },
    };
    return this.accountRepo.getPaginatedPatientAccount(
      Number(page),
      Number(limit),
      where,
      select,
    );
  }

  /** Strips passwordHash before returning to any HTTP caller. */
  private toSafeView(
    props: ReturnType<
      import("../domain/patientAccount.entity").PatientAccount["toProps"]
    >,
  ) {
    const { passwordHash, ...safe } = props;
    return safe;
  }
}
