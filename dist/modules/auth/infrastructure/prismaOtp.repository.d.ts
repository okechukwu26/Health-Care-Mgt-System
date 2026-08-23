import { Otp } from "../domain/otp.entity";
import { OtpRepository } from "../domain/otp.repository";
export declare class PrismaOtpRepository implements OtpRepository {
    findByUserId(userId: string): Promise<Otp | null>;
    findByHashCode(codeHash: string): Promise<Otp | null>;
    save(otp: Otp): Promise<void>;
    private toDomain;
    private toUserSnapshot;
}
//# sourceMappingURL=prismaOtp.repository.d.ts.map