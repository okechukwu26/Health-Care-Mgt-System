import { StaffCredentialRepository } from "../domain/staffCredential.repository";
import { CredentialNotFoundError } from "../domain/staffCredential.errors";

interface ReviewCredentialInput {
  credentialId: string;
  tenantId: string;
  reviewerMembershipId: string;
  action: "approve" | "reject";
  rejectionReason?: string | undefined;
}

export class ReviewCredentialUsecase {
  constructor(private repo: StaffCredentialRepository) {}

  async execute(input: ReviewCredentialInput) {
    const credential = await this.repo.findById(
      input.credentialId,
      input.tenantId,
    );
    if (!credential) {
      throw new CredentialNotFoundError();
    }

    if (input.action === "approve") {
      credential.approve(input.reviewerMembershipId);
    } else {
      credential.reject(
        input.reviewerMembershipId,
        input.rejectionReason ?? "No reason provided",
      );
    }

    return (await this.repo.save(credential)).toProps();
  }
}
