import { PrescriptionStatus, Prisma } from "../../../generated/prisma/client";
import { PaginatedResult } from "../../../shared/pagination";
import { PrescriptionRepository } from "../domain/prescription.repository";

export interface ListPrescriptionsInput {
  tenantId: string;
  encounterId?: string | undefined;
  status?: PrescriptionStatus | undefined;
  search?: string | undefined; // matches against item medicationName
  page?: number | undefined;
  limit?: number | undefined;
}


export class ListPrescriptionsUsecase {
  constructor(private prescriptionRepo: PrescriptionRepository) { }

  async execute(input: ListPrescriptionsInput) {
    const validStatus =
      input.status && Object.values(PrescriptionStatus).includes(input.status as any)
        ? (input.status as PrescriptionStatus)
        : undefined;

    const searchConditions: Prisma.PrescriptionWhereInput[] = [];
    if (input.search && input.search.trim()) {
      const q = input.search.trim();
      searchConditions.push(
        { items: { some: { medicationName: { contains: q, } } } },
        { encounter: { patient: { firstName: { contains: q, } } } },
        { encounter: { patient: { lastName: { contains: q, } } } },
        { encounter: { clinician: { firstName: { contains: q, } } } },
        { encounter: { clinician: { lastName: { contains: q, } } } },
      );
    }

    const where: Prisma.PrescriptionWhereInput = {
      tenantId: input.tenantId,
      deletedAt: null,
      ...(input.encounterId ? { encounterId: input.encounterId } : {}),
      ...(validStatus ? { status: validStatus } : {}),
      ...(searchConditions.length > 0 ? { OR: searchConditions } : {}),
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

    const safePage =
      Number.isFinite(Number(input.page)) && Number(input.page) > 0
        ? Math.floor(Number(input.page))
        : undefined;
    const safeLimit =
      Number.isFinite(Number(input.limit)) && Number(input.limit) > 0
        ? Math.floor(Number(input.limit))
        : undefined;

    if (!safePage || !safeLimit) {
      return this.prescriptionRepo.listByEncounter(where, include);
    }

    return this.prescriptionRepo.listPaginatedEncounter(
      safePage,
      safeLimit,
      where,
      include,
    );
  }
}

