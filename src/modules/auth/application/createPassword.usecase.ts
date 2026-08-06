import { BadRequestError } from "../../../errors";
import { OtpRepository } from "../domain/otp.repository";
import { PasswordHasher } from "../domain/passwordHasher";
import { UserRepository } from "../domain/user.repository";
interface createPasswordInput {
  otp: string;
  password: string;
  email: string;
}

export class CreatePasswordUseCase {
  constructor(
    private userRepo: UserRepository,
    private hasher: PasswordHasher,
    private otpRepo: OtpRepository,
  ) {}

  async execute(input: createPasswordInput) {
    const user = await this.userRepo.findByEmail(input.email);
    if (!user) {
      throw new BadRequestError("No user with this email exist");
    }
    const otp = await this.otpRepo.findByUserId(user.id);
    if (!otp) {
    }
  }
}
