import { CredentialStatus } from "../domain/staffCredential.entity";
import { StaffCredentialRepository } from "../domain/staffCredential.repository";

export class GetCredentialsUsecase {
  constructor(private repo: StaffCredentialRepository) {}

  async getByStaffProfile(staffProfileId: string, tenantId: string) {
    const credentials = await this.repo.findByStaffProfileId(
      staffProfileId,
      tenantId,
    );
    return credentials.map((c) => c.toProps());
  }

  async getByTenant(
    tenantId: string,
    page: number,
    limit: number,
    status?: CredentialStatus,
  ) {
    return this.repo.findByTenant(tenantId, page, limit, status);
  }
}
