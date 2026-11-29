import { StaffCredentialRepository } from "../domain/staffCredential.repository";
import { CredentialNotFoundError } from "../domain/staffCredential.errors";

interface DeleteCredentialInput {
  credentialId: string;
  tenantId: string;
}

export class DeleteCredentialUsecase {
  constructor(private repo: StaffCredentialRepository) {}

  async execute(input: DeleteCredentialInput) {
    const credential = await this.repo.findById(
      input.credentialId,
      input.tenantId,
    );
    if (!credential) {
      throw new CredentialNotFoundError();
    }

    // softDelete will throw if not PENDING
    credential.softDelete();
    await this.repo.save(credential);
  }
}
