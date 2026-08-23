import { BadRequestError } from "../../../errors";
export class ChangePasswordUseCase {
    userRepo;
    hash;
    constructor(userRepo, hash) {
        this.userRepo = userRepo;
        this.hash = hash;
    }
    async execute(input) {
        const user = await this.userRepo.findById(input.userId);
        if (!user) {
            throw new BadRequestError("user not found");
        }
        user.assertCanLogIn();
        user.noPassword();
        const isValid = this.hash.compare(input.oldPassword, user.passwordHash);
        const hashpassword = await this.hash.hash(input.newPassword);
        await this.userRepo.update(user.id, { passwordHash: hashpassword });
    }
}
//# sourceMappingURL=changePassword.usecase.js.map