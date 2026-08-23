import { PasswordHasher } from "../index";
import { OtpRepository } from "../domain/otp.repository";
import { UserRepository } from "../domain/user.repository";
export interface VerifyOtpInput {
    password: string;
    code: string;
}
export declare class ResetPasswordUseCase {
    private otps;
    private passwordHasher;
    private user;
    constructor(otps: OtpRepository, passwordHasher: PasswordHasher, user: UserRepository);
    execute(input: VerifyOtpInput): Promise<void>;
}
//# sourceMappingURL=resetPassword.usecase.d.ts.map