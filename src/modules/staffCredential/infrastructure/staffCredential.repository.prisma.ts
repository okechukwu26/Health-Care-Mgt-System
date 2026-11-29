import { db } from "../../../shared/kernel/prisma";
import { paginate, PaginatedResult } from "../../../shared/pagination";
import {
  StaffCredential,
  StaffCredentialProps,
} from "../domain/staffCredential.entity";
import { StaffCredentialRepository } from "../domain/staffCredential.repository";

export class PrismaStaffCredentialRepository
  implements StaffCredentialRepository
{
  async save(credential: StaffCredential): Promise<StaffCredential> {
    const props = credential.toProps();
    const row = await db().staffCredential.upsert({
      where: { id: props.id },
      create: {
        id: props.id,
        tenantId: props.tenantId,
        staffProfileId: props.staffProfileId,
        type: props.type,
        title: props.title,
        description: props.description,
        fileUrl: props.fileUrl,
        fileKey: props.fileKey,
        status: props.status,
        reviewedById: props.reviewedById,
        reviewedAt: props.reviewedAt,
        rejectionReason: props.rejectionReason,
        issuedBy: props.issuedBy,
        issuedDate: props.issuedDate,
        expiryDate: props.expiryDate,
      },
      update: {
        status: props.status,
        reviewedById: props.reviewedById,
        reviewedAt: props.reviewedAt,
        rejectionReason: props.rejectionReason,
        deletedAt: props.deletedAt,
        updatedAt: props.updatedAt,
      },
      include: {
        staffProfile: {
          include: {
            membership: {
              include: {
                user: { select: { id: true, firstName: true, lastName: true, email: true } },
              },
            },
          },
        },
        reviewedBy: {
          include: {
            user: { select: { id: true, firstName: true, lastName: true, email: true } },
          },
        },
      },
    });
    return this.toDomain(row);
  }

  async findById(
    id: string,
    tenantId: string,
  ): Promise<StaffCredential | null> {
    const row = await db().staffCredential.findFirst({
      where: { id, tenantId, deletedAt: null },
      include: {
        staffProfile: {
          include: {
            membership: {
              include: {
                user: { select: { id: true, firstName: true, lastName: true, email: true } },
              },
            },
          },
        },
        reviewedBy: {
          include: {
            user: { select: { id: true, firstName: true, lastName: true, email: true } },
          },
        },
      },
    });
    return row ? this.toDomain(row) : null;
  }

  async findByStaffProfileId(
    staffProfileId: string,
    tenantId: string,
  ): Promise<StaffCredential[]> {
    const rows = await db().staffCredential.findMany({
      where: { staffProfileId, tenantId, deletedAt: null },
      orderBy: { createdAt: "desc" },
      include: {
        reviewedBy: {
          include: {
            user: { select: { id: true, firstName: true, lastName: true, email: true } },
          },
        },
      },
    });
    return rows.map((row) => this.toDomain(row));
  }

  async findPendingByTenant(
    tenantId: string,
    page: number,
    limit: number,
  ): Promise<PaginatedResult<StaffCredential[] | []>> {
    return paginate("staffCredential", {
      page,
      limit,
      where: { tenantId, status: "PENDING", deletedAt: null },
      include: {
        staffProfile: {
          include: {
            membership: {
              include: {
                user: { select: { id: true, firstName: true, lastName: true, email: true } },
              },
            },
          },
        },
      },
      orderBy: { createdAt: "asc" },
    });
  }

  async delete(id: string): Promise<void> {
    await db().staffCredential.update({
      where: { id },
      data: { deletedAt: new Date() },
    });
  }

  private toDomain(row: any): StaffCredential {
    const props: StaffCredentialProps = {
      id: row.id,
      tenantId: row.tenantId,
      staffProfileId: row.staffProfileId,
      type: row.type,
      title: row.title,
      description: row.description,
      fileUrl: row.fileUrl,
      fileKey: row.fileKey,
      status: row.status,
      reviewedById: row.reviewedById,
      reviewedAt: row.reviewedAt,
      rejectionReason: row.rejectionReason,
      issuedBy: row.issuedBy,
      issuedDate: row.issuedDate,
      expiryDate: row.expiryDate,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      deletedAt: row.deletedAt,
      staffProfile: row.staffProfile,
      reviewedBy: row.reviewedBy,
    };
    return StaffCredential.reconstitute(props);
  }
}
