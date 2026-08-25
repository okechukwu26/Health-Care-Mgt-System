import { PrescriptionStatus, Prisma } from "../../../generated/prisma/client";
import { PaginatedResult } from "../../../shared/pagination";
import { PrescriptionRepository } from "../domain/prescription.repository";

export interface ListPrescriptionsInput {
  tenantId: string;
  encounterId?: string | undefined;
  status?: PrescriptionStatus | undefined;
  search?: string | undefined; // matches against item medicationName
  page?: number;
  limit?: number;
}

export class ListPrescriptionsUsecase {
  constructor(private prescriptionRepo: PrescriptionRepository) {}

  async execute(input: ListPrescriptionsInput) {
    const where: Prisma.PrescriptionWhereInput = {
      tenantId: input.tenantId,
      deletedAt: null,
      ...(input.encounterId ? { encounterId: input.encounterId } : {}),
      ...(input.status ? { status: input.status } : {}),
      ...(input.search
        ? {
            items: {
              some: {
                medicationName: { contains: input.search },
              },
            },
          }
        : {}),
    };

    const include: Prisma.PrescriptionInclude = {
      items: { where: { deletedAt: null } },
      encounter: {
        select: {
          status: true,
          patient: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
            },
          },
          chiefComplaint: true,
          clinician: {
            select: {
              firstName: true,
              lastName: true,
            },
          },
        },
      },
      prescribedBy: {
        select: {
          id: true,
        },
      },
    };

    if (!input.page || !input.limit) {
      return this.prescriptionRepo.listByEncounter(where, include);
    }

    return this.prescriptionRepo.listPaginatedEncounter(
      input.page,
      input.limit,
      where,
      include,
    );
  }
}
