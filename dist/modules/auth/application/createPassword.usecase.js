import { BadRequestError } from "../../../errors";
export class CreatePasswordUseCase {
    userRepo;
    hasher;
    otpRepo;
    constructor(userRepo, hasher, otpRepo) {
        this.userRepo = userRepo;
        this.hasher = hasher;
        this.otpRepo = otpRepo;
    }
    async execute(input) {
        const user = await this.userRepo.findByEmail(input.email);
        if (!user) {
            throw new BadRequestError("No user with this email exist");
        }
        const otp = await this.otpRepo.findByUserId(user.id);
        if (!otp) {
        }
    }
}
//# sourceMappingURL=createPassword.usecase.js.map