import bcrypt from "bcryptjs";
const SALT_ROUNDS = 12;
export class BcryptPasswordHasher {
    async hash(plainPassword) {
        return bcrypt.hash(plainPassword, SALT_ROUNDS);
    }
    async compare(plainPassword, hash) {
        return bcrypt.compare(plainPassword, hash);
    }
}
//# sourceMappingURL=bcryptPasswordHasher.js.map