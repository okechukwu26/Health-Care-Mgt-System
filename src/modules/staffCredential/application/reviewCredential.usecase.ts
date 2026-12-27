import { StaffCredentialRepository } from "../domain/staffCredential.repository";
import {
  CannotSelfApproveCredentialError,
  CredentialNotFoundError,
} from "../domain/staffCredential.errors";

interface ReviewCredentialInput {
  credentialId: string;
  tenantId: string;
  reviewerMembershipId: string;
  canSelfApprove?: boolean | undefined;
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

    if (
      credential.staffProfile?.membershipId === input.reviewerMembershipId &&
      !input.canSelfApprove
    ) {
      throw new CannotSelfApproveCredentialError();
    }

    if (input.action === "approve") {
      credential.approve(input.reviewerMembershipId);
    } else {
      credential.reject(
        input.reviewerMembershipId,
        input.rejectionReason?.trim() || "No reason provided",
      );
    }

    return (await this.repo.save(credential)).toProps();
  }
}
