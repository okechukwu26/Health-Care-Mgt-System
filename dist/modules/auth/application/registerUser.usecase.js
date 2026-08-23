import { User } from "../domain/user.entity";
export class RegisterUserUseCase {
    users;
    constructor(users) {
        this.users = users;
    }
    async execute(input) {
        let user = await this.users.findByEmail(input.email);
        if (!user) {
            user = User.create({
                firstName: input.firstName,
                lastName: input.lastName,
                email: input.email,
                ...(input.passwordHash && {
                    passwordHash: input.passwordHash,
                    hasPassword: true,
                }),
            });
            await this.users.save(user);
        }
        return user;
    }
}
//# sourceMappingURL=registerUser.usecase.js.map