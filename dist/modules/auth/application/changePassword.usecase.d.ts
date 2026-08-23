import { PasswordHasher } from "../domain/passwordHasher";
import { UserRepository } from "../domain/user.repository";
export interface ChangePasswordInput {
    oldPassword: string;
    newPassword: string;
    userId: string;
}
export declare class ChangePasswordUseCase {
    private userRepo;
    private hash;
    constructor(userRepo: UserRepository, hash: PasswordHasher);
    execute(input: ChangePasswordInput): Promise<void>;
}
//# sourceMappingURL=changePassword.usecase.d.ts.map