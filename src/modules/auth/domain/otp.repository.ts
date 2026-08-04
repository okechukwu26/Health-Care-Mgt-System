import { Otp } from "./otp.entity";

export interface OtpRepository {
  /**
   * The 1:1 relation means this is the only lookup you need — a user
   * has at most one Otp row, period, regardless of purpose or history.
   */
  findByUserId(userId: string): Promise<Otp | null>;

  /**
   * Upserts on userId — creates the row if the user has never had an
   * OTP, otherwise overwrites the existing one with the new code/purpose
   * and resets attempts/consumedAt.
   */
  save(otp: Otp): Promise<void>;
}
