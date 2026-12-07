import { StaffCredential, CredentialType } from "../domain/staffCredential.entity";
import { StaffCredentialRepository } from "../domain/staffCredential.repository";
import { db } from "../../../shared/kernel/prisma";
import { NotFoundError } from "../../../errors";

interface UploadCredentialInput {
  tenantId: string;
  staffProfileId: string;
  type: CredentialType;
  title: string;
  description?: string | undefined;
  fileUrl: string;
  fileKey?: string | undefined;
  issuedBy?: string | undefined;
  issuedDate?: Date | string | undefined;
  expiryDate?: Date | string | undefined;
}

export class UploadCredentialUsecase {
  constructor(private repo: StaffCredentialRepository) {}

  async execute(input: UploadCredentialInput) {
    const profile = await db().staffProfile.findFirst({
      where: {
        id: input.staffProfileId,
        tenantId: input.tenantId,
        deletedAt: null,
      },
      select: { id: true },
    });
    if (!profile) {
      throw new NotFoundError("Staff profile not found");
    }

    const credential = StaffCredential.create({
      tenantId: input.tenantId,
      staffProfileId: input.staffProfileId,
      type: input.type,
      title: input.title,
      ...(input.description !== undefined && { description: input.description }),
      fileUrl: input.fileUrl,
      ...(input.fileKey !== undefined && { fileKey: input.fileKey }),
      ...(input.issuedBy !== undefined && { issuedBy: input.issuedBy }),
      ...(input.issuedDate !== undefined && {
        issuedDate: new Date(input.issuedDate),
      }),
      ...(input.expiryDate !== undefined && {
        expiryDate: new Date(input.expiryDate),
      }),
    });

    return (await this.repo.save(credential)).toProps();
  }
}
