import { PaginatedResult } from "../../../shared/pagination";
import { CredentialStatus, StaffCredential } from "./staffCredential.entity";

export interface StaffCredentialRepository {
  save(credential: StaffCredential): Promise<StaffCredential>;
  findById(id: string, tenantId: string): Promise<StaffCredential | null>;
  findByStaffProfileId(
    staffProfileId: string,
    tenantId: string,
  ): Promise<StaffCredential[]>;
  findByTenant(
    tenantId: string,
    page: number,
    limit: number,
    status?: CredentialStatus,
  ): Promise<PaginatedResult<StaffCredential[] | []>>;
  delete(id: string): Promise<void>;
}
