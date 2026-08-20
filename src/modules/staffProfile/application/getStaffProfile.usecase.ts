import { Prisma } from "../../../generated/prisma/client";
import { StaffProfileRepository } from "../domain/staffProfile.repository";
import { StaffProfileNotFoundError } from "../domain/staffProfile.errors";

export class GetStaffProfileUsecase {
  constructor(private staffProfileRepo: StaffProfileRepository) {}

  async getById(id: string, tenantId: string) {
    const profile = await this.staffProfileRepo.findById(id, tenantId);
    if (!profile) throw new StaffProfileNotFoundError();
    return profile;
  }

  async getAllTenantStaff(input: {
    tenantId: string;
    page: number;
    limit: number;
    isActive?: string;
    locationId?: string;
    departmentId?: string;
  }) {
    let where: Prisma.StaffProfileWhereInput = { tenantId: input.tenantId };
    console.log(input);

    if (input.isActive !== undefined) {
      where.isActive = input.isActive === "true";
    }
    if (input.locationId) {
      where.locationId = input.locationId;
    }
    if (input.departmentId) {
      where.departmentId = input.departmentId;
    }

    return this.staffProfileRepo.getPaginatedTenantStaff(
      input.page,
      input.limit,
      where,
    );
  }
}
