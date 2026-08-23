import { Otp } from "./otp.entity";
export interface OtpRepository {
    findByUserId(userId: string): Promise<Otp | null>;
    findByHashCode(code: string): Promise<Otp | null>;
    save(otp: Otp): Promise<void>;
}
//# sourceMappingURL=otp.repository.d.ts.map