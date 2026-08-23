import { OtpRepository } from "../domain/otp.repository";
import { UserRepository } from "../domain/user.repository";
import { MembershipRepository } from "../../member/domain/membership.repository";
export interface forgetPasswordInput {
    email: string;
}
export declare class ForgetPasswordUseCase {
    private user;
    private otpRepo;
    private membership;
    constructor(user: UserRepository, otpRepo: OtpRepository, membership: MembershipRepository);
    execute(input: forgetPasswordInput): Promise<void>;
}
//# sourceMappingURL=forgetPassword.usecase.d.ts.map