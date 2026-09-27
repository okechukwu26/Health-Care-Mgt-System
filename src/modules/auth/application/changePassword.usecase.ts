import { BadRequestError } from "../../../errors";
import { PasswordHasher } from "../domain/passwordHasher";
import { UserRepository } from "../domain/user.repository";
export interface ChangePasswordInput {
  oldPassword: string;
  newPassword: string;
  userId: string;
}
export class ChangePasswordUseCase {
  constructor(
    private userRepo: UserRepository,
    private hash: PasswordHasher,
  ) {}

  async execute(input: ChangePasswordInput) {
    const user = await this.userRepo.findById(input.userId);
    if (!user) {
      throw new BadRequestError("user not found");
    }
    user.assertCanLogIn();
    user.noPassword();
    user.changePassword();

    const isValid = this.hash.compare(input.oldPassword, user.passwordHash!);
    const hashpassword = await this.hash.hash(input.newPassword);
    await this.userRepo.update(user.id, {
      passwordHash: hashpassword,
      hasChangePassword: true,
    });
  }
}
