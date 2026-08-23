import { OtpRepository } from "../domain/otp.repository";
import { PasswordHasher } from "../domain/passwordHasher";
import { UserRepository } from "../domain/user.repository";
interface createPasswordInput {
    otp: string;
    password: string;
    email: string;
}
export declare class CreatePasswordUseCase {
    private userRepo;
    private hasher;
    private otpRepo;
    constructor(userRepo: UserRepository, hasher: PasswordHasher, otpRepo: OtpRepository);
    execute(input: createPasswordInput): Promise<void>;
}
export {};
//# sourceMappingURL=createPassword.usecase.d.ts.map