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

  async getPending(tenantId: string, page: number, limit: number) {
    return this.repo.findPendingByTenant(tenantId, page, limit);
  }
}
