import { OtpRepository } from "../domain/otp.repository";

// otp/application/getActiveOtpForUser.usecase.ts — example consumer
export class GetActiveOtpForUserUseCase {
  constructor(private otps: OtpRepository) {}

  async execute(userId: string) {
    const otp = await this.otps.findByUserId(userId);
    if (!otp) return null;

    return {
      purpose: otp.purpose,
      expiresAt: otp.toProps().expiresAt,
      recipientEmail: otp.user?.email, // now available without a second User lookup
    };
  }
}
