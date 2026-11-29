import { Prisma } from "../../../generated/prisma/client";
import { PaginatedResult } from "../../../shared/pagination";
import { StaffCredential } from "./staffCredential.entity";

export interface StaffCredentialRepository {
  save(credential: StaffCredential): Promise<StaffCredential>;
  findById(id: string, tenantId: string): Promise<StaffCredential | null>;
  findByStaffProfileId(
    staffProfileId: string,
    tenantId: string,
  ): Promise<StaffCredential[]>;
  findPendingByTenant(
    tenantId: string,
    page: number,
    limit: number,
  ): Promise<PaginatedResult<StaffCredential[] | []>>;
  delete(id: string): Promise<void>;
}
