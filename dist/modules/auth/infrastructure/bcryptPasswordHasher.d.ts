import { PasswordHasher } from "../domain/passwordHasher";
export declare class BcryptPasswordHasher implements PasswordHasher {
    hash(plainPassword: string): Promise<string>;
    compare(plainPassword: string, hash: string): Promise<boolean>;
}
//# sourceMappingURL=bcryptPasswordHasher.d.ts.map